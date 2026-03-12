#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
Legal Notice Generator (with Groq Cloud API)

- Ingest Bare Acts / PDFs into a Chroma vector store (local embeddings).
- Retrieve top-k context and draft a structured legal notice via Groq Cloud API.
- Export the notice as a nicely formatted PDF.
- Includes error handling, metadata, and CLI utilities.

Requirements:
  pip install typer[all] python-dotenv pypdf chromadb sentence-transformers groq rich fpdf

Environment:
  .env must contain:
    GROQ_API_KEY=your_groq_api_key_here
    GROQ_MODEL=mixtral-8x7b-32768  # or llama2-70b-4096, gemma-7b-it, etc.
"""

import base64
import os
import sys
import uuid
from datetime import datetime
from pathlib import Path
from typing import List, Optional, Dict, Any

import typer
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel
from dotenv import load_dotenv
from pypdf import PdfReader
from rich import print as rprint
from rich.console import Console
from rich.table import Table
from fpdf import FPDF
# groq is imported lazily inside get_groq_client() to avoid import-time failures
from jinja2 import Environment, FileSystemLoader, select_autoescape

try:
    from weasyprint import HTML, CSS
except ImportError:
    HTML = None
    CSS = None
# groq is imported lazily inside get_groq_client() to avoid import-time failures

# chromadb and sentence-transformers are imported lazily inside getters


# ---------- GLOBALS ----------
app = typer.Typer(help="Legal Notice Generator (with Groq Cloud API)")
api_app = FastAPI(title="Legal Notice Generator API")
api_app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
console = Console()

# Load env
load_dotenv()
_db_dir_env = os.getenv("CHROMA_DIR", "chroma_store")
_db_dir_path = Path(_db_dir_env)
if not _db_dir_path.is_absolute():
    _db_dir_path = (Path(__file__).parent / _db_dir_path).resolve()
DB_DIR = str(_db_dir_path)
GROQ_MODEL = os.getenv("GROQ_MODEL", "mixtral-8x7b-32768")
SCRIPT_DIR = Path(__file__).resolve().parent
try:
    WORKSPACE_ROOT = SCRIPT_DIR.parents[1]
except IndexError:
    WORKSPACE_ROOT = SCRIPT_DIR

TEMPLATE_DIR = Path(os.getenv("LEGAL_NOTICE_TEMPLATE_DIR", SCRIPT_DIR / "templates")).resolve()
TEMPLATE_NAME = os.getenv("LEGAL_NOTICE_TEMPLATE_NAME", "legal_notice_template.html")
TEMPLATE_CSS = os.getenv("LEGAL_NOTICE_TEMPLATE_CSS", "legal_notice_style.css")
SECTION_ORDER = [
    "Date",
    "From",
    "To",
    "Subject",
    "Background / Facts",
    "Legal Basis",
    "Demands / Relief Sought",
    "Response Timeline",
    "Consequences of Non-Compliance",
    "Disclaimer",
    "Signature",
]

REFERENCE_PREFIX = os.getenv("LEGAL_NOTICE_REFERENCE_PREFIX", "AJ")

_groq_client = None
_embedder = None
_template_env: Optional[Environment] = None


def _format_path(path: Path) -> str:
    try:
        return str(path.relative_to(WORKSPACE_ROOT))
    except ValueError:
        return str(path.resolve())


def _resolve_generated_path(path_str: str) -> Path:
    path = Path(path_str)
    if not path.is_absolute():
        return (WORKSPACE_ROOT / path).resolve()
    return path.resolve()


def _env_list(name: str, default: List[str]) -> List[str]:
    raw = os.getenv(name)
    if raw:
        values = [item.strip() for item in raw.split("|") if item.strip()]
        if values:
            return values
    return default


FIRM_DETAILS = {
    "law_office": os.getenv("LEGAL_NOTICE_LAW_OFFICE", "From the Law office of"),
    "firm_name": os.getenv("LEGAL_NOTICE_FIRM_NAME", "AB ASSOCIATES"),
    "lawyer_name": os.getenv("LEGAL_NOTICE_LAWYER_NAME", "ARUN BANSAL"),
    "lawyer_credential": os.getenv("LEGAL_NOTICE_LAWYER_CREDENTIAL", "LLM, ADVOCATE"),
    "tagline": os.getenv("LEGAL_NOTICE_TAGLINE", "PUBLIC SPIRITED LAWYER"),
    "court": os.getenv("LEGAL_NOTICE_COURT", "PUNJAB AND HARYANA HIGH COURT"),
    "contact_phone": os.getenv("LEGAL_NOTICE_CONTACT_PHONE", "+91-978-001-9046"),
    "contact_email": os.getenv("LEGAL_NOTICE_CONTACT_EMAIL", "arunbnsal@gmail.com"),
    "address_lines": _env_list(
        "LEGAL_NOTICE_OFFICE_ADDRESS",
        [
            "AB Associates, Chamber No. 117, Ground Floor",
            "Mahatma Gandhi Complex, District Courts, Patiala",
        ],
    ),
    "logo_left": os.getenv("LEGAL_NOTICE_LOGO_LEFT", ""),
    "logo_right": os.getenv("LEGAL_NOTICE_LOGO_RIGHT", ""),
}


def get_groq_client():
    """Return an initialized Groq client or raise a RuntimeError with guidance.

    This delays creation until actually needed (e.g. during a /generate request).
    """
    global _groq_client
    if _groq_client:
        return _groq_client
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        raise RuntimeError("GROQ_API_KEY not set. Please set it in .env or the environment before calling the API.")
    try:
        from groq import Groq
        _groq_client = Groq(api_key=api_key)
        return _groq_client
    except Exception as e:
        raise RuntimeError(f"Failed to initialize Groq client: {e}") from e


def get_embedder():
    """Lazily load SentenceTransformer to avoid heavy imports at module import time."""
    global _embedder
    if _embedder:
        return _embedder
    try:
        from sentence_transformers import SentenceTransformer
        _embedder = SentenceTransformer("all-MiniLM-L6-v2")
        return _embedder
    except Exception as e:
        raise RuntimeError(f"Failed to load SentenceTransformer: {e}") from e


class ChromaEmbeddingFunction:
    """Bridge for Chroma to call local sentence-transformers."""

    @staticmethod
    def _normalize_inputs(value: Any) -> List[str]:
        """Allow Chroma to pass strings, lists of strings, or nested tuples."""
        if value is None:
            return []
        if isinstance(value, str):
            return [value]
        if isinstance(value, (list, tuple)):
            normalized: List[str] = []
            for item in value:
                if isinstance(item, str):
                    normalized.append(item)
                elif isinstance(item, (list, tuple)):
                    normalized.append(" ".join(str(part) for part in item if part))
                elif item is not None:
                    normalized.append(str(item))
            return normalized
        return [str(value)]

    def __call__(self, input: List[str]):
        emb = get_embedder()
        return emb.encode(input, convert_to_numpy=True).tolist()

    def embed_documents(self, documents: List[str] | None = None, **kwargs):
        """Chroma >=1.3 passes RecordSets; normalize everything to strings."""
        raw = documents if documents is not None else (
            kwargs.get("texts")
            or kwargs.get("documents")
            or kwargs.get("input")
        )
        docs = self._normalize_inputs(raw)
        if not docs:
            return []
        return self(docs)

    def embed_query(self, query: str | None = None, **kwargs):
        """Provide a single-vector embedding for similarity queries."""
        raw = query if query is not None else kwargs.get("input") or kwargs.get("text")
        texts = self._normalize_inputs(raw)
        if not texts:
            raise ValueError("embed_query requires a query string")
        return self(texts)

    def name(self):
        return "all-MiniLM-L6-v2"


# Lazy chroma client + collection
_chroma_client = None
_chroma_collection = None


def get_chroma_client():
    global _chroma_client
    if _chroma_client:
        return _chroma_client
    try:
        import chromadb
        _chroma_client = chromadb.PersistentClient(path=DB_DIR)
        return _chroma_client
    except Exception as e:
        raise RuntimeError(f"Failed to initialize chromadb PersistentClient: {e}") from e


def get_collection():
    global _chroma_collection
    if _chroma_collection:
        return _chroma_collection
    client = get_chroma_client()
    try:
        _chroma_collection = client.get_or_create_collection(
            name="legal-notices",
            embedding_function=ChromaEmbeddingFunction()
        )
        return _chroma_collection
    except Exception as e:
        raise RuntimeError(f"Failed to get/create collection: {e}") from e


def get_template_env() -> Optional[Environment]:
    """Return a cached Jinja2 environment if templates are available."""
    global _template_env
    if _template_env is not None:
        return _template_env
    if not TEMPLATE_DIR.exists():
        return None
    loader = FileSystemLoader(str(TEMPLATE_DIR))
    _template_env = Environment(loader=loader, autoescape=select_autoescape(["html", "xml"]))
    return _template_env


def parse_notice_sections(text: str) -> Dict[str, str]:
    """Extract structured sections from the generated notice text."""
    sections: Dict[str, str] = {}
    current_key: Optional[str] = None
    buffer: List[str] = []

    for raw_line in text.splitlines():
        line = raw_line.strip()
        if not line and current_key is None:
            continue
        if ":" in line:
            candidate, remainder = line.split(":", 1)
            candidate = candidate.strip()
            if candidate in SECTION_ORDER:
                if current_key is not None:
                    sections[current_key] = "\n".join(buffer).strip()
                current_key = candidate
                buffer = [remainder.strip()]
                continue
        if current_key is None:
            continue
        buffer.append(raw_line.rstrip())

    if current_key is not None:
        sections[current_key] = "\n".join(buffer).strip()
    return sections


def render_notice_html(
    sections: Dict[str, str],
    raw_text: str,
    query: str,
    context_hits: List[dict],
    metadata: Optional[Dict[str, Any]] = None,
    template_styles: Optional[Dict[str, Any]] = None,
) -> str:
    """Render the notice HTML using the configured Jinja2 template."""
    env = get_template_env()
    if env is None:
        raise RuntimeError("Template directory not available")
    template = env.get_template(TEMPLATE_NAME)
    structured_sections = []
    for title in SECTION_ORDER:
        value = sections.get(title, "")
        structured_sections.append({
            "title": title,
            "text": value,
            "lines": [ln.strip() for ln in value.splitlines() if ln.strip()],
        })

    section_map = {item["title"]: item for item in structured_sections}
    subject_section = section_map.get("Subject")
    to_section = section_map.get("To")
    signature_section = section_map.get("Signature")
    from_section = section_map.get("From")
    body_sections = [
        item
        for item in structured_sections
        if item["title"]
        not in {"Date", "Subject", "To", "Signature"}
    ]

    context = {
        "sections": structured_sections,
        "section_map": section_map,
        "subject_section": subject_section,
        "to_section": to_section,
        "signature_section": signature_section,
        "from_section": from_section,
        "body_sections": body_sections,
        "raw_text": raw_text,
        "query": query,
        "generated_at": datetime.now(),
        "model": GROQ_MODEL,
        "context_hits": context_hits,
        "firm": FIRM_DETAILS,
        "metadata": metadata or {},
    }
    return template.render(context)

# ---------- HELPERS ----------
def info_banner():
    rprint(
        f"[bold cyan]Legal Notice Generator[/bold cyan]  "
        f"• [green]Model:[/green] {GROQ_MODEL}  "
        f"• [green]DB:[/green] {Path(DB_DIR).resolve()}"
    )


def chunk_text_words(text: str, max_words: int = 250) -> List[str]:
    """
    Simple word-based chunking that stays within small embedding sweet spots.
    Avoids external tokenizers for offline reliability.
    """
    words = text.split()
    chunks = []
    for i in range(0, len(words), max_words):
        chunk = " ".join(words[i:i + max_words]).strip()
        if chunk:
            chunks.append(chunk)
    return chunks


def extract_pdf_text_chunks(pdf_path: Path, max_words: int = 250) -> List[str]:
    chunks: List[str] = []
    try:
        reader = PdfReader(str(pdf_path))
    except Exception as e:
        raise RuntimeError(f"Failed to open PDF '{pdf_path}': {e}") from e

    for idx, page in enumerate(reader.pages):
        try:
            text = page.extract_text()
        except Exception as e:
            rprint(f"[yellow]Warning: failed to extract text from page {idx+1}: {e}[/yellow]")
            continue
        if not text:
            continue
        for c in chunk_text_words(text, max_words=max_words):
            chunks.append(c)
    return chunks


def ingest_pdf(pdf_path: Path, source_label: Optional[str] = None) -> int:
    if not pdf_path.exists() or not pdf_path.is_file():
        raise FileNotFoundError(f"No file found at: {pdf_path}")

    chunks = extract_pdf_text_chunks(pdf_path)
    if not chunks:
        rprint(f"[yellow]No extractable text found in '{pdf_path}'. Skipping.[/yellow]")
        return 0

    ids = [str(uuid.uuid4()) for _ in chunks]
    metadatas = [{"source": str(pdf_path), "source_label": source_label or pdf_path.stem}] * len(chunks)

    # Let Chroma compute embeddings via our embedding function (do NOT pass precomputed vectors)
    col = get_collection()
    col.add(ids=ids, documents=chunks, metadatas=metadatas)
    return len(chunks)


def retrieve(query: str, k: int = 4) -> List[dict]:
    """
    Returns a list of dicts: [{document, id, metadata}, ...]
    Gracefully handles empty collections.
    """
    try:
        # If empty collection, Chroma may still "work" but return empty
        col = get_collection()
        results = col.query(query_texts=[query], n_results=k)
    except Exception as e:
        raise RuntimeError(f"Chroma query failed: {e}") from e

    docs = results.get("documents") or []
    ids = results.get("ids") or []
    metas = results.get("metadatas") or []

    # results["documents"] is a list of lists (batch dimension)
    if not docs or not docs[0]:
        return []

    out = []
    for i in range(len(docs[0])):
        out.append({
            "document": docs[0][i],
            "id": ids[0][i] if ids and ids[0] else None,
            "metadata": metas[0][i] if metas and metas[0] else {}
        })
    return out


# ----------------- API / generation storage -----------------
OUTPUT_DIR_NAME = os.getenv("LEGAL_NOTICE_OUTPUT_DIR", "generator")
raw_generated_dir = Path(OUTPUT_DIR_NAME)
if not raw_generated_dir.is_absolute():
    GENERATED_DIR = (WORKSPACE_ROOT / raw_generated_dir).resolve()
else:
    GENERATED_DIR = raw_generated_dir.resolve()

GENERATED_DIR.mkdir(parents=True, exist_ok=True)

# simple in-memory store for generated notices metadata
NOTICES_STORE: Dict[str, Dict[str, Any]] = {}


class GenerateRequest(BaseModel):
    q: Optional[str] = None
    petitionType: Optional[str] = None
    petitionerName: Optional[str] = None
    respondentName: Optional[str] = None
    caseNumber: Optional[str] = ""
    court: Optional[str] = None
    facts: Optional[str] = None
    k: int = 4
    include_context: bool = True
    max_tokens: int = 4096
    output: Optional[str] = None
    # Custom template styling
    templateId: Optional[str] = None
    templateStyles: Optional[Dict[str, Any]] = None

    def build_query(self) -> str:
        if self.q and self.q.strip():
            return self.q.strip()
        if self.petitionType and self.petitionerName and self.respondentName and self.facts:
            parts = [
                f"Draft a legal notice for a {self.petitionType} matter.",
                f"Petitioner: {self.petitionerName}.",
                f"Respondent: {self.respondentName}.",
            ]
            if self.court:
                parts.append(f"Court: {self.court}.")
            if self.caseNumber:
                parts.append(f"Case number: {self.caseNumber}.")
            parts.append(f"Facts: {self.facts}")
            return "\n".join(parts)
        raise ValueError("Missing fields: provide either 'q' or petition details (petitionType, petitionerName, respondentName, facts)")

    def metadata(self) -> Dict[str, Any]:
        data = {
            "petition_type": self.petitionType,
            "petitioner_name": self.petitionerName,
            "respondent_name": self.respondentName,
            "case_number": self.caseNumber,
            "court": self.court,
        }
        return {k: v for k, v in data.items() if v}


def generate_notice(query: str, k: int = 4, include_context: bool = True, max_tokens: int = 4096,
                    output: Optional[str] = None, extra_metadata: Optional[Dict[str, Any]] = None,
                    template_styles: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
    """Core generation flow extracted so it can be used both by CLI and API.

    Returns a dict with keys: id, text, pdf_path (if saved), hits (list)
    """
    if not ensure_non_empty_store():
        raise RuntimeError("Vector store seems empty. Ingest PDFs first.")

    hits = retrieve(query, k=k)
    context_block = format_context_for_prompt(hits) if hits else ""
    prompt = structured_prompt(query, context_block)

    answer = call_groq(prompt, max_tokens=max_tokens)

    # determine output path
    if output:
        out_path = Path(output).expanduser()
    else:
        safe_slug = "".join(c for c in query.strip().replace(" ", "_") if c.isalnum() or c in ("_", "-"))[:40]
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        out_path = GENERATED_DIR / Path(f"notice_{safe_slug or 'draft'}_{timestamp}.pdf")

    nid = str(uuid.uuid4())
    reference_code = f"{REFERENCE_PREFIX}/{datetime.now().strftime('%Y%m%d')}/{nid.split('-')[0].upper()}"

    pdf_saved = False
    combined_metadata = {
        "reference": reference_code,
        "notice_id": nid,
        "query": query,
    }
    if extra_metadata:
        combined_metadata.update(extra_metadata)
    
    # Add template styles to metadata if provided
    if template_styles:
        combined_metadata["template_styles"] = template_styles

    if answer and answer.strip():
        save_notice_pdf(
            answer,
            out_path,
            query=query,
            context_hits=hits if include_context else [],
            metadata=combined_metadata,
            template_styles=template_styles,
        )
        pdf_saved = True

    meta = {
        "id": nid,
        "query": query,
        "created_at": datetime.now().isoformat(),
        "pdf_path": _format_path(out_path) if pdf_saved else None,
        "has_pdf": pdf_saved,
        "hits": hits,
        "text": answer,
        "reference": reference_code,
        "metadata": combined_metadata,
    }
    NOTICES_STORE[nid] = meta
    return meta


# ----------------- FastAPI endpoints -----------------
@api_app.post("/generate")
def api_generate(req: GenerateRequest):
    try:
        query = req.build_query()
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    try:
        meta = generate_notice(
            query,
            k=req.k,
            include_context=req.include_context,
            max_tokens=req.max_tokens,
            output=req.output,
            extra_metadata=req.metadata(),
            template_styles=req.templateStyles,
        )
        pdf_base64 = None
        pdf_filename = None
        if meta.get("pdf_path"):
            pdf_path = _resolve_generated_path(meta["pdf_path"])
            if pdf_path.exists():
                pdf_base64 = base64.b64encode(pdf_path.read_bytes()).decode("ascii")
                pdf_filename = pdf_path.name
        response = {
            "status": "ok",
            "petitionType": req.petitionType,
            "petitionerName": req.petitionerName,
            "respondentName": req.respondentName,
            "caseNumber": req.caseNumber or "",
            "court": req.court,
            "facts": req.facts,
            "query": query,
            "notice": meta,
            "download_url": f"/notices/{meta['id']}/download" if meta.get("id") else None,
            "pdf_base64": pdf_base64,
            "pdf_filename": pdf_filename,
            "templateStyles": req.templateStyles,
        }
        if meta.get("text"):
            response["petition"] = meta["text"]
        return response
    except RuntimeError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@api_app.get("/notices")
def api_list_notices():
    return {"count": len(NOTICES_STORE), "notices": list(NOTICES_STORE.values())}


@api_app.get("/notices/{notice_id}")
def api_get_notice(notice_id: str):
    meta = NOTICES_STORE.get(notice_id)
    if not meta:
        raise HTTPException(status_code=404, detail="Notice not found")
    # Do not leak large text by default; return metadata and hit snippets
    safe = {k: v for k, v in meta.items() if k != "text"}
    return {"notice": safe}


@api_app.get("/notices/{notice_id}/download")
def api_download_notice(notice_id: str):
    meta = NOTICES_STORE.get(notice_id)
    if not meta:
        raise HTTPException(status_code=404, detail="Notice not found")
    pdf_path = meta.get("pdf_path")
    if not pdf_path:
        raise HTTPException(status_code=404, detail="PDF not available for this notice")
    p = _resolve_generated_path(pdf_path)
    if not p.exists():
        raise HTTPException(status_code=500, detail="PDF file missing on server")
    return FileResponse(path=str(p), filename=p.name, media_type="application/pdf")


def format_context_for_prompt(hits: List[dict]) -> str:
    parts = []
    for i, h in enumerate(hits, 1):
        src = h.get("metadata", {}).get("source_label") or h.get("metadata", {}).get("source") or "unknown"
        parts.append(f"[{i}] Source: {src}\n{h['document']}")
    return "\n\n".join(parts)


def call_groq(prompt: str, max_tokens: int = 4096) -> str:
    """
    Call Groq Cloud API and return the generated text.
    Includes error handling and timeout management.
    """
    try:
        client = get_groq_client()
        chat_completion = client.chat.completions.create(
            messages=[
                {
                    "role": "system",
                    "content": "You are a meticulous Indian legal assistant. Draft professional legal notices based on provided context and queries."
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            model=GROQ_MODEL,
            max_tokens=max_tokens,
            temperature=0.1,  # Low temperature for consistent legal language
            top_p=0.9,
        )
        
        return chat_completion.choices[0].message.content.strip()
        
    except Exception as e:
        if "rate_limit" in str(e).lower():
            raise RuntimeError(f"Groq API rate limit exceeded: {e}")
        elif "authentication" in str(e).lower():
            raise RuntimeError(f"Groq API authentication failed. Check your API key: {e}")
        elif "quota" in str(e).lower():
            raise RuntimeError(f"Groq API quota exceeded: {e}")
        else:
            raise RuntimeError(f"Groq API error: {e}")


def structured_prompt(query: str, context_block: str) -> str:
    """
    Constrains the LLM to output a consistent, professional notice.
    """
    today = datetime.now().strftime("%d %B %Y")
    return f"""You are a meticulous Indian legal assistant. Using ONLY the context below, draft a formal, professional legal notice. If context is insufficient for any claim, state assumptions explicitly.

=== CONTEXT START ===
{context_block if context_block.strip() else "No relevant context was retrieved."}
=== CONTEXT END ===

QUERY:
{query}

REQUIREMENTS:
- Write in clear, formal legal language suitable for India.
- Output in the following sections with headings:
  1. Date
  2. From (Sender details as placeholders)
  3. To (Recipient details as placeholders)
  4. Subject
  5. Background / Facts
  6. Legal Basis (cite statutory provisions FROM CONTEXT ONLY if clearly relevant)
  7. Demands / Relief Sought
  8. Response Timeline
  9. Consequences of Non-Compliance
  10. Disclaimer (Not legal advice, sample template)
  11. Signature (placeholders)

CONSTRAINTS:
- Avoid inventing sections not supported by context.
- If statutes are unclear in the context, say: "Based on available context, specific statutory citation is not determinable."

FORMAT STRICTLY LIKE THIS (no extra commentary outside sections):

Date: {today}

From:
<Your Name / Firm>
<Address>
<Contact>

To:
<Recipient Name / Entity>
<Address>

Subject: <Concise subject>

Background / Facts:
<...>

Legal Basis:
<...>

Demands / Relief Sought:
<...>

Response Timeline:
<...>

Consequences of Non-Compliance:
<...>

Disclaimer:
<...>

Signature:
<Your Name>
<Designation>
"""


class NoticePDF(FPDF):
    def header(self):
        self.set_font("Arial", "B", 14)
        self.cell(0, 10, "Legal Notice", ln=True, align="C")
        self.ln(2)
        self.set_draw_color(0, 0, 0)
        self.set_line_width(0.2)
        self.line(10, self.get_y(), 200, self.get_y())
        self.ln(5)

    def footer(self):
        self.set_y(-15)
        self.set_font("Arial", "I", 8)
        self.cell(0, 10, f"Generated on {datetime.now().strftime('%Y-%m-%d %H:%M')}", 0, 0, "R")


def _save_notice_pdf_fpdf(text: str, filename: Path, context_hits: Optional[List[dict]] = None):
    def to_latin1(value: str) -> str:
        """FPDF supports Latin-1 only; replace unsupported glyphs gracefully."""
        return value.encode("latin-1", "replace").decode("latin-1")

    pdf = NoticePDF()
    pdf.set_auto_page_break(auto=True, margin=15)
    pdf.add_page()
    pdf.set_title("Legal Notice")
    pdf.set_author("Legal Notice Generator")
    pdf.set_font("Arial", size=12)

    for paragraph in text.split("\n\n"):
        for line in paragraph.split("\n"):
            pdf.multi_cell(0, 8, to_latin1(line))
        pdf.ln(2)

    if context_hits:
        pdf.add_page()
        pdf.set_font("Arial", "B", 12)
        pdf.cell(0, 10, "Appendix: Retrieved Context", ln=True)
        pdf.set_font("Arial", size=11)
        for i, h in enumerate(context_hits, 1):
            src = h.get("metadata", {}).get("source_label") or h.get("metadata", {}).get("source") or "unknown"
            pdf.multi_cell(0, 8, to_latin1(f"[{i}] Source: {src}"))
            pdf.ln(1)
            pdf.set_font("Arial", size=10)
            pdf.multi_cell(0, 6, to_latin1(h["document"]))
            pdf.ln(2)
            pdf.set_font("Arial", size=11)

    pdf.output(str(filename))
    rprint(f"[green]PDF saved as {_format_path(filename)}[/green]")


def save_notice_pdf(
    text: str,
    filename: Path,
    query: str,
    context_hits: Optional[List[dict]] = None,
    metadata: Optional[Dict[str, Any]] = None,
    template_styles: Optional[Dict[str, Any]] = None,
):
    context_hits = context_hits or []
    sections = parse_notice_sections(text)

    if HTML and CSS:
        try:
            html_content = render_notice_html(
                sections,
                text,
                query,
                context_hits,
                metadata=metadata,
                template_styles=template_styles,
            )
            
            # Generate dynamic CSS with template colors if provided
            css_content = ""
            css_path = TEMPLATE_DIR / TEMPLATE_CSS
            if css_path.exists():
                css_content = css_path.read_text()
            
            # Apply custom template colors if provided
            if template_styles:
                primary_color = template_styles.get("primaryColor", "#0f2940")
                accent_color = template_styles.get("accentColor", "#005ac1")
                
                # Create dynamic CSS variables override
                dynamic_css = f"""
                :root {{
                    --ink: {primary_color};
                    --ink-soft: {primary_color}cc;
                    --accent: {accent_color};
                    --accent-soft: {accent_color}1a;
                    --pill: {accent_color}15;
                    --pill-strong: {accent_color}30;
                }}
                .letterhead {{
                    border-bottom-color: {primary_color};
                }}
                .letterhead .brand h1 {{
                    color: {primary_color};
                }}
                .body-section h3 {{
                    color: {primary_color};
                }}
                .subject-banner {{
                    background: {primary_color}0a;
                    border-left-color: {accent_color};
                }}
                .label {{
                    color: {accent_color};
                }}
                """
                css_content = dynamic_css + css_content
            
            stylesheets = [CSS(string=css_content)] if css_content else []
            HTML(string=html_content, base_url=str(TEMPLATE_DIR)).write_pdf(str(filename), stylesheets=stylesheets)
            rprint(f"[green]PDF saved as {_format_path(filename)}[/green]")
            return
        except Exception as e:
            rprint(f"[yellow]WeasyPrint generation failed ({e}). Falling back to basic PDF.[/yellow]")

    _save_notice_pdf_fpdf(text, filename, context_hits=context_hits)


def ensure_non_empty_store() -> bool:
    try:
        # crude heuristic: ask for 1 result on a nonsense query; if nothing, likely empty
        col = get_collection()
        results = col.query(query_texts=["__ping__"], n_results=1)
        docs = results.get("documents") or []
        return bool(docs and docs[0])
    except Exception:
        # Even if this fails, we may still have data; ignore and continue
        return True


# ---------- CLI COMMANDS ----------
@app.command()
def ingest(
    pdf: str = typer.Argument(..., help="Path to a Bare Act / PDF file"),
    label: Optional[str] = typer.Option(None, help="Optional source label to show in retrievals")
):
    """Ingest a Bare Act / PDF into vector store with metadata."""
    info_banner()
    pdf_path = Path(pdf).expanduser()
    try:
        count = ingest_pdf(pdf_path, source_label=label)
    except Exception as e:
        rprint(f"[red]Ingestion failed: {e}[/red]")
        raise typer.Exit(code=1)

    if count > 0:
        rprint(f"[green]Ingested {count} chunks from: {pdf_path}[/green]")


@app.command()
def query(
    q: str = typer.Argument(..., help="Query to draft the legal notice"),
    output: Optional[str] = typer.Option(None, help="Output PDF filename (default auto)"),
    k: int = typer.Option(4, help="Top-k context passages to retrieve"),
    include_context: bool = typer.Option(True, help="Append retrieved context as PDF appendix"),
    max_tokens: int = typer.Option(4096, help="Maximum tokens for Groq API response"),
):
    """Query legal knowledge and draft a structured notice; optionally save as PDF."""
    info_banner()

    if not ensure_non_empty_store():
        rprint("[yellow]Vector store seems empty. Ingest PDFs first.[/yellow]")
        raise typer.Exit(code=1)

    # Retrieve
    rprint("[cyan]Retrieving relevant context...[/cyan]")
    hits = retrieve(q, k=k)
    if not hits:
        rprint("[yellow]No relevant context found. Proceeding with disclaimer in the notice.[/yellow]")

    # Show small table of retrieved context
    if hits:
        table = Table(show_header=True, header_style="bold magenta")
        table.add_column("#", style="dim", width=4)
        table.add_column("Source", style="green", width=40)
        table.add_column("Snippet", style="white")
        for i, h in enumerate(hits, 1):
            src = h.get("metadata", {}).get("source_label") or h.get("metadata", {}).get("source") or "unknown"
            snippet = (h["document"][:180] + "…") if len(h["document"]) > 200 else h["document"]
            table.add_row(str(i), src, snippet)
        console.print(table)

    context_block = format_context_for_prompt(hits) if hits else ""
    prompt = structured_prompt(q, context_block)

    # Generate
    rprint("[cyan]Generating legal notice with Groq...[/cyan]")
    try:
        answer = call_groq(prompt, max_tokens=max_tokens)
    except Exception as e:
        rprint(f"[red]Generation failed: {e}[/red]")
        raise typer.Exit(code=1)

    # Print draft to console
    rprint("\n[bold yellow]Draft Notice:[/bold yellow]\n")
    rprint(answer if answer else "[red]No text generated.[/red]")

    # Save PDF if requested or by default
    if output:
        out_path = Path(output).expanduser()
    else:
        safe_slug = "".join(c for c in q.strip().replace(" ", "_") if c.isalnum() or c in ("_", "-"))[:40]
        timestamp = datetime.now().strftime("%Y%m%d_%H%M")
        out_path = GENERATED_DIR / Path(f"notice_{safe_slug or 'draft'}_{timestamp}.pdf")

    notice_id = str(uuid.uuid4())
    reference_code = f"{REFERENCE_PREFIX}/{datetime.now().strftime('%Y%m%d')}/{notice_id.split('-')[0].upper()}"

    if answer and answer.strip():
        try:
            save_notice_pdf(
                answer,
                out_path,
                query=q,
                context_hits=hits if include_context else [],
                metadata={
                    "reference": reference_code,
                    "notice_id": notice_id,
                    "query": q,
                },
            )
        except Exception as e:
            rprint(f"[red]Failed to save PDF: {e}[/red]")
            raise typer.Exit(code=1)
    else:
        rprint("[red]No notice text generated. PDF not saved.[/red]")


@app.command()
def test_groq():
    """Test Groq API connection and authentication."""
    info_banner()
    rprint("[cyan]Testing Groq API connection...[/cyan]")
    
    try:
        test_response = call_groq("Hello, this is a test message. Please respond with 'Groq API is working correctly.'")
        rprint(f"[green]✓ Groq API test successful![/green]")
        rprint(f"[green]Response:[/green] {test_response}")
    except Exception as e:
        rprint(f"[red]✗ Groq API test failed: {e}[/red]")
        rprint("[yellow]Please check your GROQ_API_KEY in the .env file[/yellow]")
        raise typer.Exit(code=1)


@app.command()
def reset(confirm: bool = typer.Option(False, help="Confirm wiping the collection")):
    """Remove the entire 'legal-notices' collection."""
    info_banner()
    if not confirm:
        rprint("[yellow]Add --confirm to proceed with deletion.[/yellow]")
        raise typer.Exit(code=1)

    try:
        cc = get_chroma_client()
        try:
            cc.delete_collection("legal-notices")
        except Exception:
            # Some chroma builds expose different delete interfaces; try collection-level deletion
            col = get_collection()
            col.delete()
        rprint("[green]Collection deleted.[/green]")
    except Exception as e:
        rprint(f"[red]Failed to delete collection: {e}[/red]")
        raise typer.Exit(code=1)


@app.command()
def stats():
    """Show basic collection stats."""
    info_banner()
    try:
        # Chroma doesn't expose count directly; rough probe
        col = get_collection()
        results = col.query(query_texts=["__stat__"], n_results=10)
        approx = len(results.get("ids", [[]])[0]) if results.get("ids") else 0
        rprint(f"[green]Approx sample size from query:[/green] {approx} (not exact)")
        rprint("[cyan]Note:[/cyan] Chroma client does not expose a precise count; "
               "use external store listing if needed.")
    except Exception as e:
        rprint(f"[red]Stats query failed: {e}[/red]")


@app.command()
def serve(
    host: str = typer.Option("127.0.0.1", help="Host to bind the API server"),
    port: int = typer.Option(8000, help="Port to bind the API server"),
    reload: bool = typer.Option(False, help="Enable auto-reload for development")
):
    """Start the FastAPI server for AI notice generation."""
    info_banner()
    rprint(f"[cyan]Starting FastAPI server on {host}:{port}...[/cyan]")
    rprint("[green]API endpoints:[/green]")
    rprint(f"  POST http://{host}:{port}/generate - Generate legal notice")
    rprint(f"  GET  http://{host}:{port}/notices - List all notices")
    rprint(f"  GET  http://{host}:{port}/notices/{{id}} - Get notice details")
    rprint(f"  GET  http://{host}:{port}/notices/{{id}}/download - Download PDF")
    rprint("[yellow]Press Ctrl+C to stop the server[/yellow]\n")
    
    try:
        import uvicorn
        uvicorn.run(
            "legal_notice_groq:api_app",
            host=host,
            port=port,
            reload=reload,
            log_level="info"
        )
    except ImportError:
        rprint("[red]uvicorn not found. Install it with: pip install uvicorn[/red]")
        raise typer.Exit(code=1)
    except Exception as e:
        rprint(f"[red]Failed to start server: {e}[/red]")
        raise typer.Exit(code=1)


# ---------- ENTRY ----------
if __name__ == "__main__":
    try:
        app()
    except KeyboardInterrupt:
        rprint("\n[red]Interrupted by user.[/red]")
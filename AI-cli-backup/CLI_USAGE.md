# Legal Notice Generator – Quick Command Reference

## Environment setup
- Activate the project environment: `source ../.venv/bin/activate`
- Install dependencies from the consolidated list at the repo root:
  ```bash
  pip install -r ../../requirements.txt
  ```
- The legacy `req.txt` inside this folder mirrors the same packages for convenience.

## Bare Acts library location
- Drop every reference PDF (Bare Acts, policy manuals, prior notices) into `AI-cli/bare-acts/`.
- Example: copy `ConsumerProtectionAct.pdf` to `AI-cli/bare-acts/ConsumerProtectionAct.pdf`.
- Ingest using the existing CLI from this folder:
  ```bash
  python3 legal_notice_groq.py ingest "bare-acts/ConsumerProtectionAct.pdf" --label "Consumer Protection Act"
  ```
- Any sub-folders you create under `bare-acts/` are ignored by git, so the documents stay local only.

## Run locations
- Primary CLI (`legal_notice_groq.py`): `Project/vedant_b_sir`
- Auxiliary demo CLI (`main.py`) and template helper scripts (e.g. `generate_noti.py`): `Project/vedant_b_sir/help`

## Main project commands
All commands executed from `Project/vedant_b_sir` using `/home/vedant/legalmind-CLI/.venv/bin/python`.

```bash
# 0. Ensure vector store path is correct (optional sanity check)
echo "Using Chroma store at" $(python -c "from pathlib import Path; import os; print((Path('chroma_store_v2')).resolve())")

# 1. Test Groq API connectivity
/home/vedant/legalmind-CLI/.venv/bin/python legal_notice_groq.py test-groq

# 2. Ingest source material into Chroma
/home/vedant/legalmind-CLI/.venv/bin/python legal_notice_groq.py ingest "./bare_act.pdf" --label "Bare Act"

# 3. Generate a notice (default settings)
/home/vedant/legalmind-CLI/.venv/bin/python legal_notice_groq.py query "Breach of contract for non-payment of dues"

# 4. Generate with custom retrieval/token limits
/home/vedant/legalmind-CLI/.venv/bin/python legal_notice_groq.py query "Property dispute regarding ancestral land" --k 5 --max-tokens 5000

# 5. Check collection statistics (optional)
/home/vedant/legalmind-CLI/.venv/bin/python legal_notice_groq.py stats

# 6. Reset the vector store if required
/home/vedant/legalmind-CLI/.venv/bin/python legal_notice_groq.py reset --confirm
```

## Help folder scripts

```bash
# From Project/vedant_b_sir/help

# 1. Generate standalone PDF using static template data
/home/vedant/legalmind-CLI/.venv/bin/python generate_noti.py

# 2. Use the demo CLI (mirrors legal_notice_groq options)
/home/vedant/legalmind-CLI/.venv/bin/python main.py --help
```

## Output locations
- Default save path: `generator/` at the repository root (configurable via `LEGAL_NOTICE_OUTPUT_DIR`).
- CLI `--output` accepts absolute or relative paths when a different destination is required.
- Generated PDFs and vector-store artefacts are ignored via `.gitignore` so they are not committed accidentally.

## Companion server (FastAPI)
- Start the API server (defaults to port 8080):
  ```bash
  /home/vedant/legalmind-CLI/.venv/bin/uvicorn \
    --app-dir . \
    legal_notice_groq:api_app \
    --host 0.0.0.0 \
    --port 8080
  ```
- Primary endpoint: `POST /generate`
  ```bash
  curl -s -X POST http://localhost:8080/generate \
    -H "Content-Type: application/json" \
    -d '{
      "petitionType": "civil-property",
      "petitionerName": "Neha Gupta",
      "respondentName": "Skyline Developers Pvt. Ltd.",
      "caseNumber": "CP/4312/2025",
      "court": "District Court Pune",
      "facts": "Chronology..."
    }'
  ```
- Response highlights:
  - `petition`: formatted notice text (same as CLI output).
  - `notice.id`: identifier for later downloads.
  - `notice.pdf_path`: repository-relative PDF path (defaults to `generator/...`).
  - `download_url`: direct link to stream the PDF (`GET /notices/{id}/download`).
  - `pdf_base64` + `pdf_filename`: ready-to-send attachment payload.
- Additional endpoints:
  - `GET /notices`: list generated notices for the current process.
  - `GET /notices/{id}`: metadata only (no full text).
  - `GET /notices/{id}/download`: streams the PDF.

## Front-end integration tips
- Configure the web app with `NEXT_PUBLIC_GENERATOR_API_URL=http://localhost:8080` (or the deployed base URL).
- Submit the same JSON payload as above; render `data.petition ?? data.notice.text` for preview.
- To display or download the PDF client-side:
  ```ts
  const bytes = Uint8Array.from(atob(data.pdf_base64), c => c.charCodeAt(0));
  const blob = new Blob([bytes], { type: 'application/pdf' });
  window.open(URL.createObjectURL(blob), '_blank', 'noopener');
  ```
- Alternatively, hit `data.download_url` to fetch the file directly from the API.

## Customising the letterhead
The WeasyPrint template reads optional environment variables to populate the header:

- `LEGAL_NOTICE_LAW_OFFICE` (default: "From the Law office of")
- `LEGAL_NOTICE_FIRM_NAME` (default: "AB ASSOCIATES")
- `LEGAL_NOTICE_LAWYER_NAME` (default: "ARUN BANSAL")
- `LEGAL_NOTICE_LAWYER_CREDENTIAL` (default: "LLM, ADVOCATE")
- `LEGAL_NOTICE_TAGLINE` (default: "PUBLIC SPIRITED LAWYER")
- `LEGAL_NOTICE_COURT` (default: "PUNJAB AND HARYANA HIGH COURT")
- `LEGAL_NOTICE_CONTACT_PHONE`, `LEGAL_NOTICE_CONTACT_EMAIL`
- `LEGAL_NOTICE_OFFICE_ADDRESS` (pipe-separated lines, e.g. `Line 1|Line 2|Line 3`)
- `LEGAL_NOTICE_LOGO_LEFT`, `LEGAL_NOTICE_LOGO_RIGHT` (URLs or absolute/relative paths)
- `LEGAL_NOTICE_REFERENCE_PREFIX` (prefix for generated Ref codes; default “AJ”)

Keep this file handy for future runs or automation scripts.

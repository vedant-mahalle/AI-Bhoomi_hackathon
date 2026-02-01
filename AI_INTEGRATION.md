# AI Notice Generation Integration

This integration connects the Next.js frontend with the Python AI backend for automated legal notice generation.

## Architecture

```
┌─────────────────┐      ┌──────────────────┐      ┌─────────────────┐
│  Next.js        │      │  Next.js API     │      │  Python FastAPI │
│  Frontend       │─────▶│  Proxy Routes    │─────▶│  AI Backend     │
│  (Port 3000)    │      │  /api/ai/*       │      │  (Port 8000)    │
└─────────────────┘      └──────────────────┘      └─────────────────┘
                                                             │
                                                             ▼
                                                    ┌─────────────────┐
                                                    │  Groq AI API    │
                                                    │  + Vector DB    │
                                                    └─────────────────┘
```

## Setup Instructions

### 1. Backend Setup (Python)

```bash
cd AI-cli

# Create virtual environment (if not exists)
python3 -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
pip install uvicorn  # If not already installed

# Configure environment
cp .env.example .env  # If exists, or create new .
```

Add to `.env` file:
```env
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=mixtral-8x7b-32768
CHROMA_DIR=chroma_store
LEGAL_NOTICE_FIRM_NAME=Your Firm Name
LEGAL_NOTICE_LAWYER_NAME=Your Name
```

### 2. Ingest Legal Documents (One-time setup)

Before generating notices, you need to ingest legal documents into the vector database:

```bash
# Test Groq API connection
python legal_notice_groq.py test-groq

# Ingest bare acts and legal documents
python legal_notice_groq.py ingest "./bare_act.pdf" --label "Indian Contract Act"
python legal_notice_groq.py ingest "./another_act.pdf" --label "Civil Procedure Code"

# Check statistics
python legal_notice_groq.py stats
```

### 3. Start the AI Backend Server

```bash
cd AI-cli
source .venv/bin/activate

# Start FastAPI server
python legal_notice_groq.py serve --host 127.0.0.1 --port 8000

# For development with auto-reload
python legal_notice_groq.py serve --host 127.0.0.1 --port 8000 --reload
```

The server will start at `http://127.0.0.1:8000`

### 4. Start the Frontend (Separate Terminal)

```bash
# From project root
npm run dev
```

The frontend will start at `http://localhost:3000`

### 5. Configure Frontend Environment (Optional)

Create `.env.local` in the project root:

```env
AI_BACKEND_URL=http://127.0.0.1:8000
```

## Usage

1. **Access the AI Generator**: Navigate to "AI Generator" in the sidebar or visit `/ai-generate`

2. **Fill in Notice Details**:
   - Select notice type (Property Disputes, Recovery, etc.)
   - Enter petitioner and respondent names
   - Provide case facts and details
   - Optionally add case number and court

3. **Generate Notice**: Click "Generate Legal Notice"
   - AI will draft the notice using legal context from vector DB
   - Notice text appears in the right panel
   - PDF is automatically generated

4. **Download PDF**: Click the download button to get the formatted legal notice

## API Endpoints

### Backend (Python FastAPI)

- `POST /generate` - Generate a new legal notice
  ```json
  {
    "petitionType": "Property Disputes",
    "petitionerName": "John Doe",
    "respondentName": "Jane Smith",
    "caseNumber": "123/2025",
    "court": "High Court",
    "facts": "Detailed facts of the case...",
    "k": 4,
    "include_context": true,
    "max_tokens": 4096
  }
  ```

- `GET /notices` - List all generated notices
- `GET /notices/{id}` - Get specific notice details
- `GET /notices/{id}/download` - Download notice PDF

### Frontend (Next.js API Routes)

- `POST /api/ai/generate` - Proxy to backend generate endpoint
- `GET /api/ai/notices` - Proxy to backend notices list

## Features

✅ **AI-Powered Generation**: Uses Groq LLM for intelligent notice drafting
✅ **Legal Context**: Retrieves relevant laws from vector database
✅ **PDF Generation**: Automatic professional PDF formatting
✅ **Reference Numbers**: Auto-generated unique reference codes
✅ **Multi-Type Support**: Supports 10+ notice categories
✅ **Validation**: Form validation and error handling
✅ **Real-time Preview**: See generated content immediately

## Troubleshooting

### Backend Connection Error
**Error**: "Failed to connect to AI backend"

**Solution**:
1. Ensure Python backend is running: `python legal_notice_groq.py serve`
2. Check backend URL in `.env.local`
3. Verify port 8000 is not blocked

### Empty Vector Store
**Error**: "Vector store seems empty"

**Solution**:
1. Ingest legal documents first
2. Run: `python legal_notice_groq.py ingest "path/to/pdf" --label "Label"`

### API Key Error
**Error**: "GROQ_API_KEY not set"

**Solution**:
1. Get API key from https://console.groq.com
2. Add to `AI-cli/.env` file
3. Restart the backend server

### PDF Generation Issues
**Solution**:
1. Check if WeasyPrint is installed
2. Install system dependencies if needed (see requirements.txt)

## Development Tips

1. **Keep both servers running** during development
2. **Use separate terminals** for frontend and backend
3. **Check backend logs** for AI generation details
4. **Monitor token usage** with Groq API dashboard

## Production Deployment

For production:

1. Deploy backend on a separate server/container
2. Update `AI_BACKEND_URL` environment variable
3. Add proper authentication/authorization
4. Set up CORS properly for your domain
5. Use production-grade vector database
6. Implement rate limiting
7. Add logging and monitoring

## Tech Stack

- **Frontend**: Next.js 16, React, TypeScript, Tailwind CSS
- **Backend**: Python, FastAPI, Groq AI API
- **Vector DB**: ChromaDB with SentenceTransformers
- **PDF**: WeasyPrint, FPDF
- **Templates**: Jinja2

## Support

For issues or questions:
1. Check backend logs: `python legal_notice_groq.py serve`
2. Check browser console for frontend errors
3. Verify environment variables
4. Ensure all dependencies are installed

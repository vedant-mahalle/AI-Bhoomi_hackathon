# Quick Start Guide - AI Notice Generation

## 🚀 Quick Setup (5 minutes)

### Step 1: Install Backend Dependencies

```bash
cd AI-cli
python3 -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
pip install uvicorn
```

### Step 2: Configure API Key

Create `AI-cli/.env` file:

```env
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=mixtral-8x7b-32768
```

Get your free API key from: https://console.groq.com/keys

### Step 3: Ingest Legal Documents (Optional but Recommended)

```bash
cd AI-cli
python legal_notice_groq.py test-groq  # Test connection
python legal_notice_groq.py ingest "path/to/bare_act.pdf" --label "Bare Act"
```

### Step 4: Start Both Servers

**Option A: Manual (Recommended for development)**

Terminal 1 - Backend:
```bash
cd AI-cli
./start-backend.sh
```

Terminal 2 - Frontend:
```bash
npm run dev
```

**Option B: Concurrent (Requires `concurrently` package)**

```bash
npm install concurrently --save-dev
npm run dev:full
```

### Step 5: Access the Application

1. Open browser: http://localhost:3000
2. Click "AI Generator" in sidebar
3. Fill in the form and generate!

## 📋 Example Usage

### Generate a Property Dispute Notice

1. **Notice Type**: Property Disputes
2. **Petitioner Name**: Rajesh Kumar
3. **Respondent Name**: Suresh Sharma
4. **Case Number**: 123/2025 (optional)
5. **Court**: District Court, Mumbai (optional)
6. **Facts**: 
   ```
   The petitioner is the rightful owner of property bearing plot no. 456
   at Park Street, Mumbai. The respondent has illegally occupied the 
   property since January 2025 and refuses to vacate despite multiple 
   requests. The petitioner demands immediate vacation and handover.
   ```

Click "Generate Legal Notice" and wait 10-15 seconds.

## ✅ Verification Checklist

- [ ] Backend server running on http://127.0.0.1:8000
- [ ] Frontend server running on http://localhost:3000
- [ ] Groq API key configured in `.env`
- [ ] No errors in terminal outputs
- [ ] Can access AI Generator page
- [ ] Form fields are working

## 🔧 Troubleshooting

### "Failed to connect to AI backend"
- Backend not running → Run `cd AI-cli && ./start-backend.sh`
- Wrong port → Check if backend is on port 8000
- Check terminal for backend errors

### "GROQ_API_KEY not set"
- Create `AI-cli/.env` file
- Add your API key
- Restart backend server

### "Vector store seems empty"
- Optional: Ingest legal documents first
- Or continue - it will still generate notices without context

### Backend won't start
- Check Python version: `python3 --version` (needs 3.8+)
- Install missing packages: `pip install -r requirements.txt uvicorn`
- Check if port 8000 is free: `lsof -i :8000` (Linux/Mac)

## 📚 What Gets Generated

1. **Legal Notice Text**: Professionally formatted notice
2. **PDF Document**: Ready-to-print PDF with firm letterhead
3. **Reference Number**: Unique tracking reference
4. **Download Option**: Direct PDF download

## 🎯 Next Steps

1. Customize firm details in `AI-cli/.env`
2. Add more legal documents to vector DB
3. Customize templates in `AI-cli/templates/`
4. Add authentication (production)
5. Set up proper deployment

## 💡 Pro Tips

- Keep vector DB updated with latest acts
- Provide detailed facts for better generation
- Review generated notices before sending
- Save reference numbers for tracking
- Use templates for common scenarios

## 🆘 Need Help?

Check these files:
- Full docs: `AI_INTEGRATION.md`
- Backend CLI: `AI-cli/CLI_USAGE.md`
- Backend logs: Check terminal running `start-backend.sh`
- Frontend logs: Check browser console (F12)

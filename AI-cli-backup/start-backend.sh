#!/usr/bin/env bash
set -euo pipefail

echo "🚀 Preparing AI Notice Generation backend…"

PROJECT_ROOT="$(cd "$(dirname "$0")" && pwd)"
VENV_DIR="$PROJECT_ROOT/.venv"

if [ -d "$VENV_DIR" ]; then
    echo "🧹 Removing stale virtual environment"
    rm -rf "$VENV_DIR"
fi

echo "🛠️  Creating virtual environment"
python3 -m venv "$VENV_DIR"

echo "⚙️  Activating virtual environment"
source "$VENV_DIR/bin/activate"

echo "📦 Installing dependencies"
python3 -m pip install --upgrade pip
python3 -m pip install -r "$PROJECT_ROOT/requirements.txt"
python3 -m pip install uvicorn

if [ ! -f "$PROJECT_ROOT/.env" ]; then
    cat <<'EOF'
⚠️  .env missing! Please create AI-cli/.env with at least:
    GROQ_API_KEY=your_api_key
    GROQ_MODEL=llama-3.3-70b-versatile
EOF
    exit 1
fi

echo "🌟 Starting FastAPI server on http://127.0.0.1:8000"
python3 "$PROJECT_ROOT/legal_notice_groq.py" serve --host 127.0.0.1 --port 8000

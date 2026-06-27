# Thinking Assistant

Thinking Assistant is a multi-knowledge-base thinking coach. It helps users understand a problem, identify contradictions, retrieve relevant ideas from trusted knowledge bases, and form an executable action plan.

This first milestone provides a runnable engineering skeleton:

- Next.js + React + TailwindCSS frontend
- FastAPI backend
- Clean Architecture folders
- Problem understanding pipeline
- RAG and OpenAI provider abstractions
- Local heuristic fallback so the product can run before API keys and Chroma are configured

## Quick Start

### Backend

```bash
cd services/api
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### Frontend

```bash
npm install
npm --workspace apps/web run dev
```

Open http://localhost:3000.

On this Windows workspace you can also run:

```powershell
.\scripts\start-dev.ps1
```

## Current Scope

Milestone 1 intentionally avoids hard-coding any single book or ideology into the product. The backend exposes knowledge-base IDs and returns reference metadata through a generic interface.

Real document ingestion, Chroma persistence, OpenAI calls, export to PDF, and durable history storage are planned in later milestones.

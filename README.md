# YouTube Summarizer

A full-stack AI app that generates instant summaries of any YouTube video. Paste a URL and get a structured summary, key takeaways, and audience insights in seconds.

## Features

- Supports both youtube.com and youtu.be URL formats
- AI-generated summary with key takeaways
- Clean dark UI with green accent theme
- Markdown formatted output
- Example videos for quick testing

## Tech Stack

**Backend:** FastAPI, LangChain, Groq (llama-3.3-70b), youtube-transcript-api, Python 3.11

**Frontend:** Next.js 16, Tailwind CSS, TypeScript, react-markdown

## Getting Started

### Backend
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

Create `.env`:
```env
GROQ_API_KEY=your_groq_api_key
```

Run:
```bash
uvicorn app:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## API

### POST /summarize

**Request:**
```json
{
  "url": "https://www.youtube.com/watch?v=VIDEO_ID"
}
```

**Response:**
```json
{
  "summary": "## Summary\n...\n## Key Takeaways\n..."
}
```

## Notes

- Only works with videos that have transcripts/captions enabled
- Private or age-restricted videos are not supported
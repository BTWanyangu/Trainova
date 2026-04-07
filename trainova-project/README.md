# Trainova

A full-stack starter implementation of **Trainova**, inspired by the uploaded screencast and aligned to the concept note.

It includes:
- React + TypeScript + Tailwind frontend
- FastAPI backend
- PostgreSQL database
- Docker compose for one-command startup
- Seeded demo data matching the major screens shown in the video

## Demo login
- **Email:** alex@example.com
- **Password:** password123

## Quick start

```bash
cp .env.example .env
docker compose up --build
```

Apps:
- Frontend: http://localhost:5173
- Backend docs: http://localhost:8000/docs

## Notes

- The **Form Analysis** page is scaffolded and ready, but full workout video analysis is intentionally left for the later phase you mentioned.
- Exercise thumbnails use public web image links so the UI feels closer to a production product.

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.services.seed import seed_database

from app.api.router import api_router
from app.db.database import Base, engine

app = FastAPI(title="Trainova API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup() -> None:
    Base.metadata.create_all(bind=engine)
    seed_database()

app.include_router(api_router, prefix="/api")


@app.get("/")
def healthcheck() -> dict[str, str]:
    return {"status": "ok", "service": "trainova-api"}
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .routes import users, sandbox, dashboard
from .db import connect_db, disconnect_db
from .core.config import settings

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Connect to database
    await connect_db()
    yield
    # Shutdown: Disconnect from database
    await disconnect_db()

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    lifespan=lifespan
)

origins = [
    "http://localhost:3000",
    "https://interspheral-minna-innumerable.ngrok-free.dev",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(users.router)
app.include_router(sandbox.router)
app.include_router(dashboard.router)

@app.get("/api/health")
async def health():
    return {"status": "ok", "project": settings.PROJECT_NAME, "version": settings.VERSION}

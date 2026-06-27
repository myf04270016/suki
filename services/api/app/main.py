from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.interfaces.api.chat import router as chat_router
from app.interfaces.api.health import router as health_router
from app.interfaces.api.knowledge_bases import router as knowledge_base_router


def create_app() -> FastAPI:
    settings = get_settings()
    app = FastAPI(
        title="Thinking Assistant API",
        version="0.1.0",
        description="Multi-knowledge-base thinking coach API.",
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    app.include_router(health_router)
    app.include_router(chat_router, prefix="/api/chat", tags=["chat"])
    app.include_router(
        knowledge_base_router,
        prefix="/api/knowledge-bases",
        tags=["knowledge-bases"],
    )

    return app


app = create_app()

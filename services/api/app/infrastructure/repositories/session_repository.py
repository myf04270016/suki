from app.domain.entities.session import ThinkingSession


class InMemorySessionRepository:
    def __init__(self) -> None:
        self._sessions: dict[str, ThinkingSession] = {}

    def save(self, session: ThinkingSession) -> ThinkingSession:
        self._sessions[session.id] = session
        return session

    def get(self, session_id: str) -> ThinkingSession | None:
        return self._sessions.get(session_id)

    def list(self) -> list[ThinkingSession]:
        return list(self._sessions.values())

from typing import Protocol


class LlmClient(Protocol):
    async def complete_text(self, system_prompt: str, user_prompt: str) -> str:
        raise NotImplementedError

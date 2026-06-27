class LocalStubLlmClient:
    async def complete_text(self, system_prompt: str, user_prompt: str) -> str:
        return "Local stub response. Configure OpenAI provider in a later milestone."

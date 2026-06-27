class LocalStubVectorStore:
    def search(self, query: str, knowledge_base_ids: list[str], top_k: int) -> list[dict]:
        return []

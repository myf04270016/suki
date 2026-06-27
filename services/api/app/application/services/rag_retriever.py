from app.domain.entities.knowledge import ThoughtReference
from app.domain.entities.problem import ProblemUnderstanding


class RagRetriever:
    def search(
        self,
        problem: ProblemUnderstanding,
        knowledge_base_ids: list[str],
    ) -> list[ThoughtReference]:
        # Milestone 1 has not ingested real source documents yet.
        # Returning an empty list is intentional: references must only come from
        # retrieved chunks in a verified knowledge base.
        return []

from fastapi import APIRouter

from app.domain.entities.knowledge import KnowledgeBase

router = APIRouter()


@router.get("", response_model=list[KnowledgeBase])
def list_knowledge_bases() -> list[KnowledgeBase]:
    return [
        KnowledgeBase(
            id="kb_maoxuan",
            name="毛选",
            description="第一期知识库，后续接入真实文档 ingestion。",
            status="mvp",
        ),
        KnowledgeBase(
            id="kb_sunzi",
            name="孙子兵法",
            description="规划中的思想知识库。",
            status="planned",
        ),
        KnowledgeBase(
            id="kb_lunyu",
            name="论语",
            description="规划中的思想知识库。",
            status="planned",
        ),
        KnowledgeBase(
            id="kb_company",
            name="企业知识库",
            description="规划中的企业制度与组织知识库。",
            status="planned",
        ),
    ]

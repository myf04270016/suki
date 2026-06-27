from app.domain.entities.problem import ProblemUnderstanding


class ProblemUnderstandingService:
    def analyze(self, message: str) -> ProblemUnderstanding:
        text = message.strip()
        people = ["用户"]
        emotions: list[str] = []
        problem_type = "general_decision"

        if any(word in text for word in ["老板", "领导", "上级"]):
            people.append("上级")
            problem_type = "workplace_conflict"
        if any(word in text for word in ["团队", "成员", "同事"]):
            people.append("团队成员")
            problem_type = "team_management"
        if "创业" in text:
            people.append("潜在合伙人或市场")
            problem_type = "career_or_business_decision"
        if any(word in text for word in ["焦虑", "压力", "迷茫", "不知道"]):
            emotions.append("迷茫")
        if any(word in text for word in ["否定", "批评", "不配合"]):
            emotions.append("受挫")

        if not emotions:
            emotions.append("需要澄清")

        conflicts = self._infer_conflicts(text, people)

        return ProblemUnderstanding(
            event=text,
            people=list(dict.fromkeys(people)),
            user_goal=self._infer_goal(text),
            emotions=emotions,
            conflicts=conflicts,
            main_contradiction=self._infer_main_contradiction(text),
            secondary_contradictions=[
                "信息不足导致判断依据不稳定",
                "情绪体验与行动选择相互影响",
            ],
            problem_type=problem_type,
        )

    def _infer_goal(self, text: str) -> str:
        if "创业" in text:
            return "判断是否应该投入创业，并降低选择风险"
        if any(word in text for word in ["老板", "领导", "上级"]):
            return "获得更清晰的评价标准，并改善与上级的协作关系"
        if "团队" in text:
            return "提升团队协作质量，让任务能够稳定推进"
        return "把模糊困扰转化为可以判断和行动的问题"

    def _infer_conflicts(self, text: str, people: list[str]) -> list[str]:
        if "不配合" in text:
            return ["用户希望推进目标，团队成员的投入或协作不足"]
        if "否定" in text:
            return ["用户希望得到有效反馈，上级表达方式让用户感到被否定"]
        if "创业" in text:
            return ["发展机会的吸引力与资源、风险、能力边界之间存在张力"]
        return [f"{'、'.join(people)}之间存在目标、信息或预期不一致"]

    def _infer_main_contradiction(self, text: str) -> str:
        if "创业" in text:
            return "不是要不要创业本身，而是机会判断、资源条件和风险承受能力是否匹配"
        if "否定" in text:
            return "表面是被否定，核心是评价标准不清晰与反馈机制失衡"
        if "不配合" in text:
            return "表面是成员态度问题，核心是共同目标、责任边界和激励约束没有对齐"
        return "当前核心问题还没有被拆解成事实、目标、约束和可控行动"

export type ProblemUnderstanding = {
  event: string;
  people: string[];
  user_goal: string;
  emotions: string[];
  conflicts: string[];
  main_contradiction: string;
  secondary_contradictions: string[];
  problem_type: string;
};

export type ThoughtReference = {
  source: string;
  title: string;
  chapter?: string;
  author?: string;
  thought_tags: string[];
  relevance: string;
};

export type AnalyzeResponse = {
  session_id: string;
  problem_understanding: ProblemUnderstanding;
  answer_markdown: string;
  references: ThoughtReference[];
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

export async function analyzeProblem(message: string, knowledgeBaseIds: string[]) {
  const response = await fetch(`${API_BASE_URL}/api/chat/analyze`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      message,
      knowledge_base_ids: knowledgeBaseIds,
      stream: false
    })
  });

  if (!response.ok) {
    throw new Error(`Analyze request failed: ${response.status}`);
  }

  return (await response.json()) as AnalyzeResponse;
}

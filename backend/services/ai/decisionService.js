import { GoogleGenerativeAI } from "@google/generative-ai";
import { retrieveRelevant } from "./retrievalService.js";
import { detectIntent } from "../core/intentService.js";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const generateDecision = async (query) => {
  console.log("🔥 Query:", query);

  const intentData = (await detectIntent(query)) || {};
  const docs = (await retrieveRelevant(query)) || [];

  const context = docs.map((d) => d.content).join("\n");

  const entities = Array.isArray(intentData.entities)
    ? intentData.entities.join(", ")
    : "";

  const enrichedContext = `
Domain: ${intentData.domain || "general"}
Intent: ${intentData.intent || "recommendation"}
Entities: ${entities}

Knowledge:
${context}
`;

  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash-lite",
    });

    const prompt = `
You are a senior software architect.

Use context + general knowledge.

Always give useful decision.

Query: ${query}

Context:
${enrichedContext}

Respond in JSON:
{
  "recommendation": "...",
  "reasons": "...",
  "alternatives": "...",
  "tradeoffs": "...",
  "verdict": "..."
}
`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    const clean = text.replace(/```json|```/g, "").trim();

    try {
      return JSON.parse(clean);
    } catch {
      return {
        recommendation: clean,
        reasons: "Parsed as text",
        alternatives: "-",
        tradeoffs: "-",
        verdict: "-",
      };
    }
  } catch (err) {
    console.log("🔥 AI FAILED → SMART FALLBACK");
    console.log(err)
    return fallbackDecision(query, docs);
  }
};

// 🧠 fallback logic
const fallbackDecision = (query, docs) => {
  const combined = docs.map((d) => d.content).join(" ");
  const q = query.toLowerCase();

  let recommendation = "Based on available knowledge";
  let alternatives = "Explore related technologies";

  if (q.includes("rest")) {
    recommendation = "REST is ideal for simple APIs";
    alternatives = "GraphQL";
  }

  if (q.includes("react")) {
    recommendation = "React is great for UI development";
    alternatives = "Angular or Vue";
  }

  if (q.includes("database") || q.includes("sql")) {
    recommendation = "PostgreSQL is strong for structured data";
    alternatives = "MongoDB";
  }

  return {
    recommendation,
    reasons: combined.slice(0, 200) || "Derived from knowledge base",
    alternatives,
    tradeoffs: "Limited reasoning without AI",
    verdict: "Generated using fallback system",
  };
};

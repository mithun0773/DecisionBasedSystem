import Knowledge from "../../models/Knowledge.js";
import { getEmbedding } from "./embeddingService.js";
import { cosineSimilarity } from "../../utils/similarity.js";
import { detectIntent } from "../core/intentService.js";
export const retrieveRelevant = async (query) => {
  const queryEmbedding = await getEmbedding(query);
  let domain = "general";
  const intentData = await detectIntent(query);
  if (query.includes("database")) domain = "database";
  if (query.includes("react") || query.includes("angular")) domain = "frontend";
  if (query.includes("node") || query.includes("spring")) domain = "backend";

  const docs = await Knowledge.find({ domain: intentData.domain });

  const scored = docs.map((doc) => ({
    ...doc.toObject(),
    score: cosineSimilarity(queryEmbedding, doc.embedding),
  }));

  return scored.sort((a, b) => b.score - a.score).slice(0, 3);
};

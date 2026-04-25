import { generateDecision } from "../services/ai/decisionService.js";

let lastRequestTime = 0;

export const handleDecision = async (req, res) => {
  const now = Date.now();

  if (now - lastRequestTime < 1000) {
    return res.status(429).json({ error: "Too many Requests" });
  }
  lastRequestTime = now;

  const { query } = req.body;

  const decision = await generateDecision(query);

  res.json(decision);
};

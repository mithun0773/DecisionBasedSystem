import mongoose from "mongoose";

const decisionSchema = new mongoose.Schema({
  query: String,
  response: Object,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("DecisionHistory", decisionSchema);

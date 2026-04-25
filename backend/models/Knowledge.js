import mongoose from "mongoose";

const knowledgeSchema = new mongoose.Schema({
    domain:String,
    topic:String,
    tags:[String],
    content:String,
    embedding:[Number]
});

export default mongoose.model("Knowledge",knowledgeSchema);


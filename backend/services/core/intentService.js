import {GoogleGenerativeAI} from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const detectIntent = async(query) => {
    try{
        const model = genAI.getGenerativeModel({
            model:"gemini-2.5-flash"
        });

        const prompt = `
        Analyze the user query and return ONLY JSON:
        {
        "domain":"...",
        "intent":"...",
        "entities":[]
        }
        Query:${query}
        `;

        const result = await model.generateContent(prompt);
        const text = result.response.text();

        const clean = text.replace(/```json|```/g,"").trim();

        return JSON.parse(clean);

    }catch(err){
        console.log("Intent Fallback");
        return {
            domain:"general",
            intent:"recommendation",
            entities:[]
        };
    }
};
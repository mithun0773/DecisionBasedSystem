import mongoose from "mongoose";
import dotenv from "dotenv";

import data from "../data/seedData.json" with {type:"json"};


import connectDB from "../config/db.js";
import Knowledge from "../models/Knowledge.js";
import { getEmbedding } from "../services/ai/embeddingService.js";

dotenv.config();

await connectDB();

const seed = async() => {
    await Knowledge.deleteMany();

    for(let item of data){
        const embedding = await getEmbedding(item.content);

        await Knowledge.create({
            domain:item.domain,
            tags:item.tags,
            content:item.content,
            embedding,
        });
        console.log("Inserted:",item.domain);
    }
    console.log("Seeding Completed");
    process.exit();
};
seed();


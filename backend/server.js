import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
// import decisionRoutes from "./routes/decisionRoutes.js";
import router from "./routes/decisionRoutes.js";

dotenv.config();
connectDB();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/decision",router);
const PORT = process.env.PORT || 5000;

app.listen(PORT,() => console.log(`Server running on ${PORT}`));

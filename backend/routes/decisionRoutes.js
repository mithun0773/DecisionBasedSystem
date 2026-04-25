import express from "express";
import { handleDecision } from "../controllers/decisionController.js";

const router = express.Router();

router.post("/",handleDecision);

export default router;
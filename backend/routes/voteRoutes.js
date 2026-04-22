import express from "express";
import { castVote, checkVoted } from "../controllers/voteController.js";

const router = express.Router();

router.post("/vote", castVote);
router.get("/check", checkVoted);

export default router;
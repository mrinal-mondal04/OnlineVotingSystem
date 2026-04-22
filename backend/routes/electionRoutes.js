import express from "express";
import {
  createElection,
  getElections,
  stopElection,
} from "../controllers/electionController.js";

const router = express.Router();

router.post("/create", createElection);
router.get("/", getElections);
router.put("/stop/:id", stopElection);

export default router;
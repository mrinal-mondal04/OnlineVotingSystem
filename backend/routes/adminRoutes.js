import express from "express";
import { adminLogin, getResults } from "../controllers/adminController.js";

const router = express.Router();

router.post("/login", adminLogin);
router.get("/results", getResults);
export default router;
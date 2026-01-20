import { Router } from "express";
import { createElection, getElections } from "../controllers/electionController";
import { authMiddleware } from "../middleware/authMiddleware";


const router = Router();
router.post("/", authMiddleware, createElection);
router.get("/", getElections);
export default router;
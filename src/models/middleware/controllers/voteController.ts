import { Request, Response } from "express";
import Vote from "../models/Vote";


export const castVote = async (req: Request, res: Response) => {
const { electionId, candidate } = req.body;
const userId = (req as any).user.id;


const alreadyVoted = await Vote.findOne({ userId, electionId });
if (alreadyVoted) return res.status(400).json({ message: "Already voted" });


const vote = await Vote.create({ userId, electionId, candidate });
res.json(vote);
};
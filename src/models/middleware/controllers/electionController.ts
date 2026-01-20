import { Request, Response } from "express";
import Election from "../models/Election";


export const createElection = async (req: Request, res: Response) => {
const election = await Election.create(req.body);
res.json(election);
};


export const getElections = async (_: Request, res: Response) => {
const elections = await Election.find();
res.json(elections);
};
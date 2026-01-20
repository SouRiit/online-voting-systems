import mongoose, { Schema, Document } from "mongoose";


export interface IElection extends Document {
title: string;
candidates: string[];
}


const ElectionSchema = new Schema<IElection>({
title: { type: String, required: true },
candidates: [{ type: String, required: true }]
});


export default mongoose.model<IElection>("Election", ElectionSchema);
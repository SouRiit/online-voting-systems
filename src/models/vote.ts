import mongoose, { Schema, Document } from "mongoose";


export interface IVote extends Document {
userId: string;
electionId: string;
candidate: string;
}


const VoteSchema = new Schema<IVote>({
userId: { type: String, required: true },
electionId: { type: String, required: true },
candidate: { type: String, required: true }
});


export default mongoose.model<IVote>("Vote", VoteSchema);
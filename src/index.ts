import express from "express";
import connectDB from "./config/db";
import authRoutes from "./routes/authRoutes";
import electionRoutes from "./routes/electionRoutes";
import voteRoutes from "./routes/voteRoutes";
import dotenv from "dotenv";
dotenv.config();



const app = express();
app.use(express.json());


connectDB();


app.use("/api/auth", authRoutes);
app.use("/api/elections", electionRoutes);
app.use("/api/vote", voteRoutes);


app.listen(3000, () => console.log("Server running on port 3000"));
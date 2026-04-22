import mongoose from "mongoose";

const candidateSchema = new mongoose.Schema({
  name: String,
});

const electionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  status: { type: String, default: "active" }, // active / inactive
  candidates: [candidateSchema],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Election", electionSchema);
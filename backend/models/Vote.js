import mongoose from "mongoose";

const voteSchema = new mongoose.Schema({
  electionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Election",
    required: true,
  },
  voterId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  candidateId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  timestamp: { type: Date, default: Date.now },
});

// 🔥 Prevent duplicate voting
voteSchema.index({ electionId: 1, voterId: 1 }, { unique: true });

export default mongoose.model("Vote", voteSchema);
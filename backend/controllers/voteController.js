import Vote from "../models/Vote.js";

export const castVote = async (req, res) => {
  try {
    const { electionId, candidateId, voterId } = req.body;

    const vote = new Vote({
      electionId,
      candidateId,
      voterId,
    });

    await vote.save();

    res.json({
      message: "Vote successful",
      receiptId: vote._id,
      timestamp: vote.timestamp,
    });

  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Already voted" });
    }
    res.status(500).json({ error: err.message });
  }
};

export const checkVoted = async (req, res) => {
  const { electionId, voterId } = req.query;

  const vote = await Vote.findOne({ electionId, voterId });

  res.json({ voted: !!vote });
};
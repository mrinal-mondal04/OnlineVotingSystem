import Admin from "../models/Admin.js";
import Vote from "../models/Vote.js";
import Election from "../models/Election.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const adminLogin = async (req, res) => {
  const { admin_id, password } = req.body;

  try {
    const admin = await Admin.findOne({ admin_id });

    if (!admin) {
      return res.json({ success: false, message: "Admin not found" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.json({ success: false, message: "Invalid password" });
    }

    const token = jwt.sign(
      { id: admin._id },
      "SECRET_KEY",
      { expiresIn: "1d" }
    );

    res.json({
      success: true,
      token,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};


// controllers/adminController.js



export const getResults = async (req, res) => {
  try {
    const elections = await Election.find().lean();

    const voteCounts = await Vote.aggregate([
      {
        $group: {
          _id: {
            electionId: "$electionId",
            candidateId: "$candidateId",
          },
          votes: { $sum: 1 },
        },
      },
    ]);

    // convert aggregation into easy lookup
    const resultMap = {};

    voteCounts.forEach((item) => {
      const eId = item._id.electionId.toString();
      const cId = item._id.candidateId.toString();

      if (!resultMap[eId]) resultMap[eId] = {};
      resultMap[eId][cId] = item.votes;
    });

    // attach vote count with elections
    const finalData = elections.map((election) => {
      const eId = election._id.toString();

      const candidatesWithVotes = election.candidates.map((c) => ({
        ...c,
        votes: resultMap[eId]?.[c._id.toString()] || 0,
      }));

      return {
        ...election,
        candidates: candidatesWithVotes,
      };
    });

    res.json(finalData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
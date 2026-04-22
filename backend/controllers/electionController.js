import Election from "../models/Election.js";

export const createElection = async (req, res) => {
  try {
    const { name, candidates } = req.body;

    const election = new Election({
      name,
      candidates,
      status: "active",
    });

    await election.save();
    res.json(election);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getElections = async (req, res) => {
  try {
    const elections = await Election.find();
    res.json(elections);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const stopElection = async (req, res) => {
  try {
    const { id } = req.params;

    await Election.findByIdAndUpdate(id, { status: "inactive" });

    res.json({ message: "Election stopped" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Admin from "./models/Admin.js";

const createAdmin = async () => {
  await mongoose.connect("mongodb://online_voting:Voting@ac-mlrlg4x-shard-00-00.kjemg5h.mongodb.net:27017,ac-mlrlg4x-shard-00-01.kjemg5h.mongodb.net:27017,ac-mlrlg4x-shard-00-02.kjemg5h.mongodb.net:27017/?ssl=true&replicaSet=atlas-10os1j-shard-0&authSource=admin&appName=voting");

  const hashedPassword = await bcrypt.hash("admin123", 10);

  const admin = new Admin({
    admin_id: "admin001",
    password: hashedPassword,
  });

  await admin.save();

  console.log("Admin created");
  mongoose.disconnect();
};

createAdmin();
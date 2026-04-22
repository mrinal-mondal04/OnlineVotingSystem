import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  phone: {
    type: String,
  },
  uniqueId: {                 //ADD THIS
    type: String,
    required: true,
    unique: true,             //prevents duplicate voters
  },
  dob: {
    type: Date,
  },
  password: {
    type: String,
    required: true,
  },
  otp: {
    type: String,
  },

  otpExpires: {
    type: Date,
  },
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

export default User;
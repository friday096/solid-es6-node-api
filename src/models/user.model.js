import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    age: {
      type: Number,
    },

    address: {
      type: String,
    },

    gender: {
      type: String,
      enum: ["male", "female", "other"], // restrict values
    },

       role: {
      type: Number,
       enum: [1,2], // 1 for admin, 2 for regular user
       default: 2,
    },

           status: {
      type: String,
       enum: ["active", "inactive"], // 1 for admin, 2 for regular user
       default: "active",
    },

    phone: {
      type: String,
      match: /^[0-9]{10}$/, // 10 digit validation
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);

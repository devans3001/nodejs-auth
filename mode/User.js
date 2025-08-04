// Mongoose Schemas

import mongoose from "mongoose";
const { Schema } = mongoose;

// Schema for user
const userSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      minLength: [8, "Password must exceed 8 characters"],
      select: false, //when turn false this prevents this varaible from being displayed during query i.e it wont show if we decide to fetch a user details
    },
    role: {
      type: String,
      default: "user",
      enum: ["user", "admin"],
    },
  },
  {
    timestamps: true,
  }
);

export const User = mongoose.model("user-test", userSchema);

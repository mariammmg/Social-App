import mongoose, { Schema,model } from "mongoose";
import { IUser, Gender } from "../../interface/user.interface.js";

const schema = new Schema<IUser>(
  {
    userName: {
      type: String,
      required: true,
      trim: true
    },
    password: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      trim: true,
      unique: true
    },
    profilePicturePath: {
      type: String
    },
    gender: {
      type: Number,
      enum: Gender
    },
    isVerified: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

export const User = model<IUser>("User", schema);
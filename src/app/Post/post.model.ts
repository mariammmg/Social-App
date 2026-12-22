import mongoose, { Schema } from "mongoose";
import { IPost, Visibility } from "../../interface/post.interface.js";

const schema = new Schema<IPost>(
  {
    media: {
      type: String
    },
    text: {
      type: String,
      required: true
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    visibility: {
      type: String,
      enum: Visibility,
      default: Visibility.onlyMe
    },
    likesCount: {
      type: Number,
      default: 0
    },
    commentsCount: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

export const Post = mongoose.model<IPost>("Post", schema);
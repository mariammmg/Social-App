import { Schema, model, Types } from "mongoose";

export enum ReactionType {
  LIKE = "like",
  LOVE = "love",
  HAHA = "haha",
  WOW = "wow",
  SAD = "sad",
  ANGRY = "angry"
}

export interface IReaction {
    _id?:Types.ObjectId | string,
  userId: Types.ObjectId | string;
  modelId: Types.ObjectId | string;
  onModel: "Post" | "Comment";
  reaction: ReactionType;
}

const reactionSchema = new Schema<IReaction>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    modelId: {
      type: Schema.Types.ObjectId,
      refPath: "onModel",
      required: true
    },
    onModel: {
      type: String,
      enum: ["Post", "Comment"],
      default: "Post"
    },
    reaction: {
      type: String,
      enum: ReactionType,
      default: ReactionType.LIKE
    }
  },
  {
    timestamps: true
  }
);

export const Reaction = model<IReaction>("Reaction", reactionSchema);
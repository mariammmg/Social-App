import mongoose, { Schema, Types } from "mongoose";

export interface IFriendList {
  friends: (Types.ObjectId | string)[];
}

const friendListSchema = new Schema<IFriendList>(
  {
    friends: [
      {
        type: Schema.Types.ObjectId,
        ref: "User"
      }
    ]
  },
  {
    timestamps: {
      updatedAt: false
    }
  }
);

export const FriendList = mongoose.model<IFriendList>(
  "FriendList",
  friendListSchema
);
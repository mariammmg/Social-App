import mongoose, { Schema, Types } from "mongoose";

export interface IRequest {
  sender: Types.ObjectId | string;
  receiver: Types.ObjectId | string;
}

const requestListSchema = new Schema<IRequest>(
  {
    sender: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    receiver: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  {
    timestamps: {
      updatedAt: false
    }
  }
);

export const RequestList = mongoose.model<IRequest>(
  "RequestList",
  requestListSchema
);
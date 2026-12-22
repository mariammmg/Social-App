import mongoose from "mongoose";

export enum Visibility {
  onlyMe = "only me",
  onlyFriends = "only friends"
}

export interface IPost {
  _id?: mongoose.Types.ObjectId | string;
  media?: string;
  text: string;
  author: mongoose.Types.ObjectId | string;
  visibility?: Visibility;
  likesCount?: number;
  commentsCount?: number;
  createdAt?: Date;
  updatedAt?: Date;
}
export interface UpdatePostDTO {
  text?: string;
  visibility?: Visibility;
}
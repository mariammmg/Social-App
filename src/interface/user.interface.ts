import mongoose from "mongoose";

export enum Gender {
  male = 0,
  female = 1
}

export interface IUser {
  _id?: mongoose.Types.ObjectId | string;
  userName: string;
  password: string;
  email: string;
  profilePicturePath?: string;
  gender: Gender;
  isVerified?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}
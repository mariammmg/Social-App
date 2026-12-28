import S3Cloud from "../../common/cloud/s3.cloud.js";
import {AppError} from "../../common/error/error.js";
import {userrepository} from "../User/user.repository.js"
import { requestrepository } from "../User/requestlist.repository.js";



import {friendlistRepo}  from "../User/friendlist.repository.js";
import * as requestlistRepo from "../User/requestlist.repository.js";

export class UserService {
  async sendFriendRequest(senderId: string, receiverId: string) {
    const requestExist = await requestrepository.getOne({
      $or: [
        { sender: senderId, receiver: receiverId },
        { sender: receiverId, receiver: senderId }
      ]
    });

    if (requestExist) {
      throw new AppError("You already have a request", 409);
    }

    const friendExist = await friendlistRepo.getOne({
      friends: { $all: [senderId, receiverId] }
    });

    if (friendExist) {
      throw new AppError("You are already friends", 409);
    }

    await requestrepository.create({
      sender: senderId,
      receiver: receiverId
    });
  }

  async acceptFriendRequest(userId: string, friendRequestId: string) {
    const requestExist = await requestrepository.getOne({
      _id: friendRequestId
    });

    if (!requestExist) {
      throw new AppError("Request not found", 404);
    }

    if (requestExist.receiver.toString() !== userId) {
      throw new AppError("You are not authorized", 403);
    }

    await requestrepository.deleteOne({
      _id: friendRequestId
    });

    await friendlistRepo.create({
      friends: [
        requestExist.sender,
        requestExist.receiver
      ]
    });
  }

  async declineFriendRequest(userId: string, friendRequestId: string) {
    const requestExist = await requestrepository.getOne({
      _id: friendRequestId
    });

    if (!requestExist) {
      throw new AppError("Request not found", 404);
    }

    if (requestExist.receiver.toString() !== userId) {
      throw new AppError("You are not authorized", 403);
    }

    await requestrepository.deleteOne({
      _id: friendRequestId
    });
  }

  async deleteFriendRequest(userId: string, friendRequestId: string) {
    const requestExist = await requestrepository.getOne({
      _id: friendRequestId
    });

    if (!requestExist) {
      throw new AppError("Request not found", 404);
    }

    if (requestExist.sender.toString() !== userId) {
      throw new AppError("You are not authorized", 403);
    }

    await requestrepository.deleteOne({
      _id: friendRequestId
    });
  }

/*async uploadProfilePicture(userId: string, file: Express.Multer.File) {
  const user = await userrepository.getOne({_id:userId});

  if (!user) {
    throw new Error("User not found");
  }

  if (user.profilePicturePath) {
    await S3Cloud.deleteFile(user.profilePicturePath);
  }

  const result = await S3Cloud.uploadFile(file, "profile-pictures");
  return await userrepository.updateOne({_id:userId}, {
    profilePicturePath: result
  });
  
}*/
async uploadProfilePicture(
  userId: string,
  originalname: string,
  mimetype: string
) {
  const folderName = `users/${userId}`;

  return await S3Cloud.generatePresignedUrl(
    {
      originalname,
      mimetype
    },
    folderName
  );
}

}

export const userService = new UserService();
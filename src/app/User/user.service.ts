import {AppError} from "../../common/error/error.js";



import * as friendlistRepo from "../User/friendlist.repository.js";
import * as requestlistRepo from "../User/requestlist.repository.js";
export class UserService {
  async sendFriendRequest(senderId: string, receiverId: string) {
    const requestExist = await requestlistRepo.getRequest({
      $or: [
        { sender: senderId, receiver: receiverId },
        { sender: receiverId, receiver: senderId }
      ]
    });

    if (requestExist) {
      throw new AppError("You already have a request", 409);
    }

    const friendExist = await friendlistRepo.getFriendList({
      friends: { $all: [senderId, receiverId] }
    });

    if (friendExist) {
      throw new AppError("You are already friends", 409);
    }

    await requestlistRepo.createRequest({
      sender: senderId,
      receiver: receiverId
    });
  }

  async acceptFriendRequest(userId: string, friendRequestId: string) {
    const requestExist = await requestlistRepo.getRequest({
      _id: friendRequestId
    });

    if (!requestExist) {
      throw new AppError("Request not found", 404);
    }

    if (requestExist.receiver.toString() !== userId) {
      throw new AppError("You are not authorized", 403);
    }

    await requestlistRepo.deleteRequest({
      _id: friendRequestId
    });

    await friendlistRepo.createFriendList({
      friends: [
        requestExist.sender,
        requestExist.receiver
      ]
    });
  }

  async declineFriendRequest(userId: string, friendRequestId: string) {
    const requestExist = await requestlistRepo.getRequest({
      _id: friendRequestId
    });

    if (!requestExist) {
      throw new AppError("Request not found", 404);
    }

    if (requestExist.receiver.toString() !== userId) {
      throw new AppError("You are not authorized", 403);
    }

    await requestlistRepo.deleteRequest({
      _id: friendRequestId
    });
  }

  async deleteFriendRequest(userId: string, friendRequestId: string) {
    const requestExist = await requestlistRepo.getRequest({
      _id: friendRequestId
    });

    if (!requestExist) {
      throw new AppError("Request not found", 404);
    }

    if (requestExist.sender.toString() !== userId) {
      throw new AppError("You are not authorized", 403);
    }

    await requestlistRepo.deleteRequest({
      _id: friendRequestId
    });
  }
}

export const userService = new UserService();
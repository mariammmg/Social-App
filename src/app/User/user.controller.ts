import { Router, Request, Response, NextFunction } from "express";
import { authGuard } from "../../middleware/auth.middleware.js";
import { userService } from "./user.service.js";
import { AuthRequest } from "../../middleware/auth.middleware.js";
import { toBytes, uploadFile } from "../../common/multer/multer.js";
import { AppError } from "../../common/error/error.js";
import { fileValidation } from "../../middleware/filevalidation.middleware.js";

export const userRouter = Router();

userRouter.post(
  "/send-friend-request",
  authGuard,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const senderId = (req as AuthRequest).user!.sub!;
      const { receiverId } = req.body;

      await userService.sendFriendRequest(senderId, receiverId);

      res.status(201).json({
        message: "Friend request sent successfully",
        success: true
      });
    } catch (error) {
      next(error);
    }
  }
);

userRouter.post(
  "/accept-friend-request",
  authGuard,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = (req as AuthRequest).user!.sub!;
      const { friendRequestId } = req.body;

      await userService.acceptFriendRequest(userId, friendRequestId);

      res.status(200).json({
        message: "Friend request accepted successfully",
        success: true
      });
    } catch (error) {
      next(error);
    }
  }
);

userRouter.post(
  "/decline-friend-request",
  authGuard,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = (req as AuthRequest).user!.sub!;
      const { friendRequestId } = req.body;

      await userService.declineFriendRequest(userId, friendRequestId);

      res.status(200).json({
        message: "Friend request declined successfully",
        success: true
      });
    } catch (error) {
      next(error);
    }
  }
);

userRouter.post(
  "/delete-friend-request",
  authGuard,
  async (req:Request, res: Response, next: NextFunction) => {
    try {
      const userId = (req as AuthRequest).user!.sub!;;
      const { friendRequestId } = req.body;

      await userService.deleteFriendRequest(userId, friendRequestId);

      res.status(200).json({
        message: "Friend request deleted successfully",
        success: true
      });
    } catch (error) {
      next(error);
    }
  }
);

userRouter.patch(
  "/profile-picture",
  authGuard,
  uploadFile("pp",toBytes(5,"mb")),
  fileValidation,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      if(!req.file){
        throw new AppError("file is required",404)
      }
      const userId = (req as AuthRequest).user!.sub!;

      const user = await userService.uploadProfilePicture(
        userId,
        req.file
      );

      res.status(200).json({
        message: "Profile picture updated successfully",
        user
      });
    } catch (error) {
      next(error);
    }
  }
);

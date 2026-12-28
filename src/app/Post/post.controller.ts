import { Router,Request, Response, NextFunction } from "express";
import { postService } from "./post.service.js";
import { authGuard, AuthRequest } from "../../middleware/auth.middleware.js";
import { uploadFile } from "../../common/multer/multer.js";
import { toBytes } from "../../common/multer/multer.js";
import { fileValidation } from "../../middleware/filevalidation.middleware.js"


export const postRouter = Router();
postRouter.get(
  "/get-all",
  authGuard,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { limit, skip } = req.query;

      const posts = await postService.getAllPosts(
        (req as AuthRequest).user!.sub!,
        Number(limit),
        Number(skip)
      );

      res.status(200).json({
        message: "Posts fetched successfully",
        success: true,
        data: posts
      });
    } catch (error) {
      next(error);
    }
  }
);
postRouter.post(
  "/",
  authGuard,
  uploadFile("media", toBytes(5, "mb")),
  fileValidation,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as AuthRequest).user!.sub!;
        console.log(req.file)
      await postService.createPost(req.body,userId,req.file);

      res.status(201).json({
        message: "Post created successfully",
        success: true
      });
    } catch (error) {
      next(error);
    }
  }
);

postRouter.get(
  "/:postId",
  authGuard,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const post = await postService.getOnePost(
        req.params.postId as string,
        (req as AuthRequest).user!.sub!
      );

      res.status(200).json({
        message: "Post fetched successfully",
        success: true,
        data: post
      });
    } catch (error) {
      next(error);
    }
  }
);

postRouter.delete(
  "/:postId",
  authGuard,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await postService.deletePost(
        req.params.postId as string,
        (req as AuthRequest).user!.sub!
      );

      res.status(200).json({
        message: "Post deleted successfully",
        success: true
      });
    } catch (error) {
      next(error);
    }
  }
);

postRouter.patch(
  "/:postId",
  authGuard,
  uploadFile("media", toBytes(5, "mb")),
  fileValidation,
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      await postService.updatePost(
        req.params.postId as string,
        (req as AuthRequest).user!.sub!,
        req.body,
        req.file
      );

      res.status(200).json({
        message: "Post updated successfully",
        success: true
      });
    } catch (error) {
      next(error);
    }
  }
);
postRouter.post(
  "/add-reaction",
  authGuard,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { postId, reactionType } = req.body;

      await postService.addReaction(
        postId as string,
        (req as AuthRequest).user!.sub!,
        reactionType
      );

      res.status(200).json({
        message: "Reaction processed successfully",
        success: true
      });
    } catch (error) {
      next(error);
    }
  }
);


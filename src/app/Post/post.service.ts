
import { AppError } from "../../common/error/error.js";
import { Visibility, UpdatePostDTO } from "../../interface/post.interface.js";
import S3Cloud from "../../common/cloud/s3.cloud.js";
import { ReactionType } from "../Reaction/reaction.model.js";
import { reactionRepo } from "../Reaction/reaction.repository.js";
import {postRepo} from "./post.repository.js"

interface CreatePostDTO {
  text: string;
  visibility?: Visibility;
}

export class PostService {
  async createPost(data: CreatePostDTO, userId: string,file?:Express.Multer.File) {
    let media
    if(file){
      console.log("hi")
        media= await S3Cloud.uploadFile(file,"post-image")
    }
    console.log(media)
    await postRepo.create({
      text: data.text,
      media,
      visibility: data.visibility,
      author: userId
    });
  }

  async getOnePost(postId: string, userId: string) {
    const post = await postRepo.getOne({ _id: postId });

    if (!post) {
      throw new AppError("Post not found", 404);
    }

    if (
      post.visibility === Visibility.onlyMe &&
      post.author.toString() !== userId
    ) {
      throw new AppError("You are not authorized", 403);
    }

    return post;
  }

  async deletePost(postId: string, userId: string) {
    const post = await postRepo.getOne({ _id: postId });

    if (!post) {
      throw new AppError("Post not found", 404);
    }

    if (
      post.author.toString() !== userId
    ) {
      throw new AppError("You are not authorized", 403);
    }
    if(post.media){await S3Cloud.deleteFile(post.media)}
    
     await postRepo.deleteOne({
      _id: postId
    });

  }

  async updatePost(
    postId: string,
    userId: string,
    data: UpdatePostDTO
    ,file?:Express.Multer.File
  ) {
    const post = await postRepo.getOne({ _id: postId });

    if (!post) {
      throw new AppError("Post not found", 404);
    }

    if (post.author.toString() !== userId) {
      throw new AppError("You are not authorized", 403);
    }
    if(file && post.media){
        await S3Cloud.deleteFile(post.media)
    }
    let media
    if(file){
     media= await S3Cloud.uploadFile(file,"post-image")
    }

   const newpost= await postRepo.updateOne(
      { _id: postId },
      data,
      media
      
    );
    return newpost
  }
  async addReaction(
  postId: string,
  userId: string,
  reactionType: ReactionType
) {
  const reaction = await reactionRepo.getOne({
    modelId: postId,
    userId,
    onModel: "Post"
  });

  if (!reaction) {
    return await reactionRepo.create({
      userId,
      modelId: postId,
      onModel: "Post",
      reaction: reactionType
    });
  }

  if (reaction.reaction === reactionType) {
    await reactionRepo.deleteOne({
      _id: reaction._id
    });
  } else {
    await reactionRepo.updateOne(
      { _id: reaction._id },
      { reaction: reactionType }
    );
  }
}
  
}

export const postService = new PostService();
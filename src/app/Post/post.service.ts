import * as postRepo from "./post.repository.js";
import { AppError } from "../../common/error/error.js";
import { Visibility, UpdatePostDTO } from "../../interface/post.interface.js";
import S3Cloud from "../../common/cloud/s3.cloud.js";

interface CreatePostDTO {
  text: string;
  visibility?: Visibility;
}

export class PostService {
  async createPost(data: CreatePostDTO, userId: string,file?:Express.Multer.File) {
    let media
    if(file){
        media= await S3Cloud.uploadFile(file,"post-image")
    }
    await postRepo.createPost({
      text: data.text,
      media,
      visibility: data.visibility,
      author: userId
    });
  }

  async getOnePost(postId: string, userId: string) {
    const post = await postRepo.getPostById({ _id: postId });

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
    const post = await postRepo.getPostById({ _id: postId });

    if (!post) {
      throw new AppError("Post not found", 404);
    }

    if (
      post.author.toString() !== userId
    ) {
      throw new AppError("You are not authorized", 403);
    }
    if(post.media){await S3Cloud.deleteFile(post.media)}
    
     await postRepo.deletePost({
      _id: postId
    });

  }

  async updatePost(
    postId: string,
    userId: string,
    data: UpdatePostDTO
    ,file?:Express.Multer.File
  ) {
    const post = await postRepo.getPostById({ _id: postId });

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
  
}

export const postService = new PostService();
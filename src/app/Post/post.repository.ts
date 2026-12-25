import { AbstractRepository } from "../../common/utils/abstract.repository.js";
import { IPost, UpdatePostDTO } from "../../interface/post.interface.js";
import { Post } from "./post.model.js";

import {QueryFilter, UpdateQuery } from "mongoose";
/*

export async function createPost(data: IPost) {
  return Post.create(data);
}

export async function getPostById(filter: QueryFilter<IPost>) {
  return Post.findOne(filter, {}, { lean: true });
}

export async function deletePost(filter: QueryFilter<IPost>) {
   return  Post.deleteOne(filter);
}
export async function updateOne(
  filter: QueryFilter<IPost>,
  data: UpdatePostDTO,
  media?:string
  
) {
  return Post.findOneAndUpdate(filter,{...data,media}, {
    returnDocument: "after"
  });
}*/


export class PostRepository extends AbstractRepository<IPost> {
  constructor() {
    super(Post);
  }

  override async updateOne(
    filter: QueryFilter<IPost>,
    data: UpdateQuery<IPost>,
    media?: string
  ) {
    return super.updateOne(filter, {
      ...data,
      media
    });
  }
}
export const postRepo = new PostRepository();
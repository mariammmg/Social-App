import { QueryFilter } from "mongoose";
import { FriendList, IFriendList } from "./friendlist.model.js";

export async function createFriendList(data: IFriendList) {
  return await FriendList.create(data);
}

export async function getFriendList(filter: QueryFilter<IFriendList>) {
  return await FriendList.findOne(filter);
}

export async function deleteFriendList(filter: QueryFilter<IFriendList>) {
  return await FriendList.deleteOne(filter);
}
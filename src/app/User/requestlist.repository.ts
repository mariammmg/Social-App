import { QueryFilter } from "mongoose";
import { RequestList, IRequest } from "../User/requestlist.model.js";

export async function createRequest(data: IRequest) {
  return await RequestList.create(data);
}

export async function getRequest(filter: QueryFilter<IRequest>) {
  return await RequestList.findOne(filter);
}

export async function deleteRequest(filter: QueryFilter<IRequest>) {
  return await RequestList.deleteOne(filter);
}
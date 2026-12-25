
import { RequestList, IRequest } from "../User/requestlist.model.js";
import { AbstractRepository } from "../../common/utils/abstract.repository.js";
/*
export async function createRequest(data: IRequest) {
  return await RequestList.create(data);
}

export async function getRequest(filter: QueryFilter<IRequest>) {
  return await RequestList.findOne(filter);
}

export async function deleteRequest(filter: QueryFilter<IRequest>) {
  return await RequestList.deleteOne(filter);
}
  */
 class requestRepository extends AbstractRepository<IRequest> {
   constructor() {
     super(RequestList);
   }
 }
 
 export const requestrepository = new requestRepository();
 
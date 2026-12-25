import { AbstractRepository } from "../../common/utils/abstract.repository.js";
import { IReaction, Reaction } from "./reaction.model.js";

class reactionRepository extends AbstractRepository<IReaction> {
   constructor() {
     super(Reaction);
   }
 }
 
 export const reactionRepo = new reactionRepository();
import { IUser } from "../../interface/user.interface.js";


/*
export async function createUser(data: IUser) {
  return User.create(data);
}

export async function checkUserExists(email: string) {
  return User.findOne({ email });
}

export async function getUserById(id: string) {
  return User.findOne(
    { _id: id },
    {},
    { lean: true }
  );
}

export async function updateUserData(
  userId: string,
  data: Partial<IUser>
) {
  return await User.findOneAndUpdate(
    { _id: userId },
    { $set: data },
    {returnDocument:"after"}
  );
}*/
import { AbstractRepository } from "../../common/utils/abstract.repository.js";
import {User} from "../User/user.model.js";


class userRepository extends AbstractRepository<IUser> {
  constructor() {
    super(User);
  }
}

export const userrepository = new userRepository();

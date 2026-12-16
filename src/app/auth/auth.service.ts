import bcrypt from "bcrypt";
import { randomInt } from "crypto";
import jwt from "jsonwebtoken";

import { IUser, Gender } from "../../interface/user.interface.js";

import {
  checkUserExists,
  createUser,
  getUserById
} from "../User/user.repository.js";

import { AppError } from "../../common/error/error.js";
import * as cache from "../../common/cache/redis.js";
import { sendMail } from "../../common/email/nodemailer.js";
import { toSeconds } from "../../common/utils/index.js";

interface RegisterDTO {
  userName: string;
  email: string;
  password: string;
  gender: Gender;
}

interface LoginDTO {
  email: string;
  password: string;
}

export class AuthService {
  async register(data: RegisterDTO) {
    const user = await checkUserExists(data.email);

    if (user) {
      throw new AppError("User already exists", 404);
    }

    data.password = await bcrypt.hash(data.password, 10);

    const newUser = await createUser(data as IUser);

    const userData = await getUserById(newUser._id.toString());

    if (!userData) {
      throw new AppError("User not found", 404);
    }

    const { password, ...rest } = userData;

    const code = randomInt(1000, 10000).toString();

    await cache.set(
      `OTP:${data.email}`,
      code,
      toSeconds(15, "m")
    );

    await sendMail(
      data.email,
      "Verify your account",
      `
        <h1>Verify your account</h1>
        <p>Your account verification code is: ${code}</p>
      `
    );

    return rest;
  }

  async login(data: LoginDTO) {
    const user = await checkUserExists(data.email);

    if (!user) {
      throw new AppError("User not found", 404);
    }

    const isPasswordMatch = await bcrypt.compare(
      data.password,
      user.password
    );

    if (!isPasswordMatch) {
      throw new AppError("Invalid password", 401);
    }

    const token = jwt.sign(
      {
        sub: user._id,
        userName: user.userName
      },
      process.env.SECRET_KEY!,
      {
        expiresIn: "1d"
      }
    );

    return token;
  }
}

export const authService = new AuthService();
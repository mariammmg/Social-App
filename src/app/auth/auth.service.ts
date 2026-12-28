import bcrypt from "bcrypt";
import { randomInt } from "crypto";
import jwt from "jsonwebtoken";

import { IUser, Gender } from "../../interface/user.interface.js";
import {userrepository} from "../User/user.repository.js"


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
    const user = await userrepository.getOne({email:data.email});

    if (user) {
      throw new AppError("User already exists", 404);
    }

    data.password = await bcrypt.hash(data.password, 10);

    const newUser = await userrepository.create(data as IUser);

    const userData = await userrepository.getOne({_id:newUser._id});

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
    const user = await userrepository.getOne({email:data.email});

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
    if(!user.isVerified){
      throw new AppError("please verify your account", 401);
    }
    const accessToken = jwt.sign(
    {
      sub: user._id,
      userName: user.userName
    },
    process.env.SECRET_KEY!,
    {
      expiresIn: "1h"
    }
  );

  const refreshToken = jwt.sign(
    {
      sub: user._id,
      userName: user.userName
    },
    process.env.REFRESH_TOKEN_SECRET!,
    {
      expiresIn: "1d"
    }
  );

  await cache.set(
    `REFRESH_TOKEN:${refreshToken}`,
    refreshToken,
    toSeconds(1, "d")
  );

  return {
    accessToken,
    refreshToken
  };
    
  }
  async refresh(token: string) {
  const payload = jwt.verify(
    token,
    process.env.REFRESH_TOKEN_SECRET!
  ) as jwt.JwtPayload;

  const cachedToken = await cache.get(`REFRESH_TOKEN:${token}`);
 // console.log(cachedToken)
  
  if (!cachedToken) {
    throw new AppError("Please log in again", 401);
  }

  const accessToken = jwt.sign(
    { sub: payload.sub, userName: payload.userName },
    process.env.SECRET_KEY!,
    { expiresIn: "1h" }
  );

  const newRefreshToken = jwt.sign(
    { sub: payload.sub, userName: payload.userName },
    process.env.REFRESH_TOKEN_SECRET!,
    { expiresIn: "1d" }
  );
  await cache.set(
    `REFRESH_TOKEN:${newRefreshToken}`,
    newRefreshToken,
    toSeconds(1, "d")
  );
  await cache.deleteKey(`REFRESH_TOKEN:${token}`);

  return {
    accessToken,
    refreshToken: newRefreshToken
  };
}
 async  verifyAccount(code: string, email: string) {
  const user = await userrepository.getOne({email});;

  if (!user) {
    throw new AppError("User not found", 404);
  }

  const cachedCode = await cache.get(`OTP:${email}`);

  if (!cachedCode) {
    throw new AppError("Invalid code or expired code", 400);
  }

  if (cachedCode !== code) {
    throw new AppError("Invalid code", 400);
  }

  const updatedUser = await userrepository.updateOne(
    {_id:user._id},
    { isVerified: true }
    
  );

  await cache.deleteKey(`OTP:${email}`);

  return updatedUser;
}
}

export const authService = new AuthService();
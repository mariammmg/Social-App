import {z} from "zod";
import { Gender } from "../../interface/user.interface.js";

export const registerDto = z.object({
  userName: z.string().trim().min(2).max(20),
  email: z.email().trim().toLowerCase(),
  password: z.string().trim().min(8),
  profilePicPath: z.string().optional(),
  gender: z.enum(Gender)
});
export const loginDto=z.object({
    email:z.email().trim().toLowerCase(),
    password:z.string().min(8),
})
export const verfiyAccountDto =z.object({
    email:z.email().trim().toLowerCase(),
    code:z.string().length(4)
})
import { Router, Request, Response, NextFunction } from "express";
import { authService } from "../auth/auth.service.js";
import { validationMiddleware } from "../../middleware/validation.middleware.js";
import { loginDto, registerDto,verfiyAccountDto } from "./auth.dto.js";

export const authRouter = Router();

authRouter.post(
  "/register",validationMiddleware(registerDto),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await authService.register(req.body);

      res.status(201).json({
        message: "User registered successfully",
        success: true,
        data: user
      });
    } catch (error) {
      next(error);
    }
  }
);

authRouter.post(
  "/login",validationMiddleware(loginDto),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { accessToken, refreshToken } = await authService.login(req.body);

      res.status(200).json({
        message: "Login successfully",
        success: true,
        data: {
          accessToken,
          refreshToken
        }})}
    catch (error) {
      next(error);
    }
  }
);
authRouter.post(
  "/refresh",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { token } = req.body;

      const { accessToken, refreshToken } = await authService.refresh(token);

      res.status(200).json({
        message: "OK",
        success: true,
        data: {
          accessToken,
          refreshToken
        }
      });
    } catch (error) {
      next(error);
    }
  }
);
authRouter.patch(
  "/verify-account",
  validationMiddleware(verfiyAccountDto),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email, code } = req.body;

      const user = await authService.verifyAccount(code, email);

      res.status(200).json({
        message: "User verified successfully",
        success: true,
        data: user
      });
    } catch (error) {
      next(error);
    }
  }
);
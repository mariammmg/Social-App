import { Router, Request, Response, NextFunction } from "express";
import { authService } from "../auth/auth.service.js";
import { validationMiddleware } from "../../middleware/validation.middleware.js";
import { loginDto, registerDto } from "./auth.dto.js";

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
      const token = await authService.login(req.body);

      res.status(200).json({
        message: "Login successful",
        success: true,
        token
      });
    } catch (error) {
      next(error);
    }
  }
);
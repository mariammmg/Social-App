import express, { Request, Response, NextFunction } from "express";
import "./common/db/connection.js";
import { authRouter } from "./app/auth/auth.controller.js";
import { AppError } from "./common/error/error.js";
import { userRouter } from "./app/User/user.controller.js";
import { postRouter } from "./app/Post/post.controller.js";

const app = express();

app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/post", postRouter);
app.use(
  (error: AppError, req: Request, res: Response, next: NextFunction) => {
    const status = error.status || 500;

    res.status(status).json({
      message: error.message,
      success: false
    });
  }
);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
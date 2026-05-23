import { type NextFunction, type Request, type Response } from "express";
import { StatusCodes } from "http-status-codes";

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
    success: false,
    message: error.message || "Something went wrong",
    errors: error,
  });
};
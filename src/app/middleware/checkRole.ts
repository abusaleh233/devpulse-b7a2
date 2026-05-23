import type { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

export const checkRole = (
  ...roles: string[]
) => {
  return (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    const userRole = req.user?.role;

    if (!userRole || !roles.includes(userRole)) {
      res.status(StatusCodes.FORBIDDEN).json({
        success: false,
        message: "Forbidden Access",
      });

      return;
    }

    next();
  };
};
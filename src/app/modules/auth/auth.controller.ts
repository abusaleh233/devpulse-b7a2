import { type Request, type Response } from "express";
import { StatusCodes } from "http-status-codes";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import {
  loginUser,
  registerUser,
} from "./auth.service";
import {
  validateLoginData,
  validateRegisterData,
} from "./auth.validation";

export const signup = catchAsync(
  async (req: Request, res: Response) => {
    const validationError =
      validateRegisterData(req.body);

    if (validationError) {
      sendResponse(
        res,
        StatusCodes.BAD_REQUEST,
        {
          success: false,
          message: validationError,
        }
      );

      return;
    }

    const result = await registerUser(
      req.body
    );

    sendResponse(
      res,
      StatusCodes.CREATED,
      {
        success: true,
        message:
          "User registered successfully",
        data: result,
      }
    );
  }
);

export const login = catchAsync(
  async (req: Request, res: Response) => {
    const validationError =
      validateLoginData(req.body);

    if (validationError) {
      sendResponse(
        res,
        StatusCodes.BAD_REQUEST,
        {
          success: false,
          message: validationError,
        }
      );

      return;
    }

    const result = await loginUser(req.body);

    sendResponse(res, StatusCodes.OK, {
      success: true,
      message: "Login successful",
      data: result,
    });
  }
);
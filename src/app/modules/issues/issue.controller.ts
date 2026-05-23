import { type Request, type Response } from "express";
import { StatusCodes } from "http-status-codes";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { validateIssueData } from "./issue.validation";

import {
  createIssueService,
  deleteIssueService,
  getAllIssuesService,
  getSingleIssueService,
  updateIssueService,
} from "./issue.service";

export const createIssue =
  catchAsync(
    async (req: Request, res: Response) => {
      const validationError =
        validateIssueData(req.body);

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

      const reporter_id = req.user?.id;

      const result =
        await createIssueService(
          req.body,
          reporter_id as number
        );

      sendResponse(
        res,
        StatusCodes.CREATED,
        {
          success: true,
          message:
            "Issue created successfully",
          data: result,
        }
      );
    }
  );

export const getAllIssues =
  catchAsync(
    async (req: Request, res: Response) => {
      const sort =
        (req.query.sort as string) ||
        "newest";

      const type = req.query.type as string;

      const status =
        req.query.status as string;

      const result =
        await getAllIssuesService(
          sort,
          type,
          status
        );

      sendResponse(res, StatusCodes.OK, {
        success: true,
        data: result,
      });
    }
  );

export const getSingleIssue =
  catchAsync(
    async (req: Request, res: Response) => {
      const id = Number(req.params.id);

      const result =
        await getSingleIssueService(id);

      sendResponse(res, StatusCodes.OK, {
        success: true,
        data: result,
      });
    }
  );

export const updateIssue =
  catchAsync(
    async (req: Request, res: Response) => {
      const id = Number(req.params.id);

      const result =
        await updateIssueService(
          id,
          req.body,
          {
            id: req.user?.id as number,
            role:
              req.user?.role as string,
          }
        );

      sendResponse(res, StatusCodes.OK, {
        success: true,
        message:
          "Issue updated successfully",
        data: result,
      });
    }
  );

export const deleteIssue =
  catchAsync(
    async (req: Request, res: Response) => {
      const id = Number(req.params.id);

      await deleteIssueService(id);

      sendResponse(res, StatusCodes.OK, {
        success: true,
        message:
          "Issue deleted successfully",
      });
    }
  );
import {type IIssue } from "../../types/issue.types";

export const validateIssueData = (
  payload: IIssue
) => {
  const { title, description, type } =
    payload;

  if (!title || !description || !type) {
    return "All fields are required";
  }

  if (title.length > 150) {
    return "Title cannot exceed 150 characters";
  }

  if (description.length < 20) {
    return "Description must be at least 20 characters";
  }

  if (
    !["bug", "feature_request"].includes(type)
  ) {
    return "Invalid issue type";
  }

  return null;
};
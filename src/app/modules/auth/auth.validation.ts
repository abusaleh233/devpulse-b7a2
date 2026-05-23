import { type IUser, type ILoginUser } from "../../types/auth.types";

export const validateRegisterData = (
  payload: IUser
) => {
  const { name, email, password, role } = payload;

  if (!name || !email || !password) {
    return "All fields are required";
  }

  if (password.length < 6) {
    return "Password must be at least 6 characters";
  }

  if (
    role &&
    !["contributor", "maintainer"].includes(role)
  ) {
    return "Invalid role";
  }

  return null;
};

export const validateLoginData = (
  payload: ILoginUser
) => {
  const { email, password } = payload;

  if (!email || !password) {
    return "Email and password required";
  }

  return null;
};
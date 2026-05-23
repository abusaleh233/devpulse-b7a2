import jwt from "jsonwebtoken";
import {type JwtPayloadType } from "../types/auth.types";

export const createToken = (payload: JwtPayloadType) => {
  return jwt.sign(payload, process.env.JWT_SECRET as string, {
    expiresIn: "7d",
  });
};
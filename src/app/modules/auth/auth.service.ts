import bcrypt from "bcrypt";
import { pool } from "../../config/db";
import {
  type ILoginUser,
  type IUser,
} from "../../types/auth.types";
import { createToken } from "../../utils/createToken";

export const registerUser = async (
  payload: IUser
) => {
  const { name, email, password, role } =
    payload;

  const existingUser = await pool.query(
    `SELECT * FROM users WHERE email = $1`,
    [email]
  );

  if (existingUser.rows.length > 0) {
    throw new Error("Email already exists");
  }

  const hashedPassword = await bcrypt.hash(
    password,
    Number(process.env.BCRYPT_SALT_ROUNDS)
  );

  const result = await pool.query(
    `
    INSERT INTO users
    (name, email, password, role)
    VALUES ($1, $2, $3, $4)
    RETURNING id, name, email, role, created_at, updated_at
    `,
    [
      name,
      email,
      hashedPassword,
      role || "contributor",
    ]
  );

  return result.rows[0];
};

export const loginUser = async (
  payload: ILoginUser
) => {
  const { email, password } = payload;

  const userResult = await pool.query(
    `SELECT * FROM users WHERE email = $1`,
    [email]
  );

  const user = userResult.rows[0];

  if (!user) {
    throw new Error("User not found");
  }

  const isPasswordMatched =
    await bcrypt.compare(
      password,
      user.password
    );

  if (!isPasswordMatched) {
    throw new Error("Invalid password");
  }

  const token = createToken({
    id: user.id,
    name: user.name,
    role: user.role,
  });

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      created_at: user.created_at,
      updated_at: user.updated_at,
    },
  };
};
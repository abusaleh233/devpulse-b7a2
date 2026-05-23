export interface IUser {
  id?: number;
  name: string;
  email: string;
  password: string;
  role?: "contributor" | "maintainer";
  created_at?: Date;
  updated_at?: Date;
}

export interface ILoginUser {
  email: string;
  password: string;
}

export interface JwtPayloadType {
  id: number;
  name: string;
  role: "contributor" | "maintainer";
}
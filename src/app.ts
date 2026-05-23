import express, { type Application, type Request, type Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import routes from "./app/routes";
import { errorHandler } from "./app/middleware/errorHandler";
import { notFound } from "./app/middleware/notFound";

dotenv.config();

const app: Application = express();

app.use(cors());
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send({
    success: true,
    message: "DevPulse API Running Successfully",
  });
});

app.use("/api", routes);

app.use(notFound);

app.use(errorHandler);

export default app;


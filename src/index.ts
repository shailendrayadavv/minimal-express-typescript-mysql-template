import express from "express";
import { env } from "./env";
import cors from "cors";
import helmet from "helmet";
import { RequestLogger } from "./request-logger";
import { initDB } from "./database/db-connection";

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(RequestLogger);

// routes

app.use((req, res, next) => {
  res.status(404).json({ message: "Route not Found!" });
});

app.use((err: Error, req: any, res: any, next: any) => {
  console.error(err.stack);
  res.status(500).json({ message: "Internal Server Error!" });
});

initDB().then(() => {
  app.listen(env.PORT, () => {
    console.log(`🚀 Server running on port ${env.PORT}`);
  });
});

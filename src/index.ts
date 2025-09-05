import express from "express";
import cors from "cors";
import helmet from "helmet";
import { RequestLogger } from "./utils/request-logger";
import { authenticate } from "./utils/authenticate";
import { authorize } from "./utils/authorize";
import userRoutes from "./routes/user.route";
import authRoutes from "./routes/auth.route";
import { NotFoundHandler } from "./utils/404-handler";
import { globalErrorHandler } from "./utils/global-error-handler";
import { initDB } from "./database/db-connection";
import { env } from "./utils/env";

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(RequestLogger);

// routes
app.use("/user", authenticate, authorize("SUPER_ADMIN"), userRoutes);
app.use("/auth", authRoutes);
//routes

app.use(NotFoundHandler);
app.use(globalErrorHandler);

initDB().then(() => {
  app.listen(env.PORT, () => {
    console.log(`🚀 Server running on port ${env.PORT}`);
  });
});

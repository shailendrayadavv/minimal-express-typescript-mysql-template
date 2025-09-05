import "reflect-metadata";
import { DataSource } from "typeorm";
import { env } from "../utils/env";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: env.DB_HOST,
  port: Number(env.DB_PORT),
  username: env.DB_USER,
  password: env.DB_PASSWORD,
  database: env.DB_NAME,
  synchronize: false,
  logging: true,
  entities: [
    env.NODE_ENV === "production"
      ? "dist/database/entities/*.js"
      : "src/database/entities/*.ts",
  ],
  migrations: [
    env.NODE_ENV === "production"
      ? "dist/database/migrations/*.js"
      : "src/database/migrations/*.ts",
  ],
  extra: {
    connectionLimit: env.DB_CONNECTION_LIMIT,
  },
});

export const initDB = async () => {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
      console.log("✅ Database connected");
    }
  } catch (error) {
    console.error("❌ Database connection failed:", error);
    process.exit(1);
  }
};

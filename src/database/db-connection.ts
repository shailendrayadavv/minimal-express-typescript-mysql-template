import "reflect-metadata";
import { DataSource } from "typeorm";
import { env } from "../env";
// import { User } from "../entities/User";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: env.DB_HOST,
  port: Number(env.DB_PORT),
  username: env.DB_USER,
  password: env.DB_PASSWORD,
  database: env.DB_NAME,
  entities: [],
  synchronize: false,
  logging: true,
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

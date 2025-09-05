function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`❌ Missing required environment variable: ${key}`);
  }
  return value;
}

export const env = {
  NODE_ENV: requireEnv("NODE_ENV"),
  PORT: requireEnv("PORT"),
  DB_HOST: requireEnv("DB_HOST"),
  DB_PORT: requireEnv("DB_PORT"),
  DB_USER: requireEnv("DB_USER"),
  DB_PASSWORD: requireEnv("DB_PASSWORD"),
  DB_NAME: requireEnv("DB_NAME"),
  DB_CONNECTION_LIMIT: requireEnv("DB_CONNECTION_LIMIT"),
  JWT_SECRET: requireEnv("JWT_SECRET"),
};

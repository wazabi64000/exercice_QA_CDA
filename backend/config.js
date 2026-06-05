import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../.env") });

export const config = {
  port: Number(process.env.PORT || 3001),
  db: {
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3309),
    user: process.env.DB_USER || "compta",
    password: process.env.DB_PASSWORD || "compta",
    database: (process.env.DB_NAME || "comptamanager").trim(),
  },
  jwt: {
    secret: process.env.JWT_SECRET || "comptamanager-secret-formation",
    expiresIn: process.env.JWT_EXPIRES_IN || "8h",
    expiresInTest: process.env.JWT_EXPIRES_IN_TEST || "3s",
  },
};

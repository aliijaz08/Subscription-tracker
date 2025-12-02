import { config } from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Determine environment
const isDev = process.env.NODE_ENV !== "production";

// Load correct .env file
config({
  path: path.resolve(
    __dirname,
    isDev ? "../.env.development.local" : "../.env.production.local"
  ),
});

// Export all env variables
export const {
  PORT = 5500,
  NODE_ENV = "development",
  MongoDB_URI,
  JWT_SECRET,
  JWT_EXPIRES_IN,
  Arcjet_API_Key,
  Arcjet_ENV,
  SERVER_URL,
  Email_User,  // ✅ ADD THIS LINE
  Email_Pass 
} = process.env;

export const QSTASH_URL = process.env.QSTASH_URL;
export const QSTASH_TOKEN = process.env.QSTASH_TOKEN;

// Debug output
console.log("Loaded ENV File:", isDev ? ".env.development.local" : ".env.production.local");
console.log("MongoDB_URI Loaded:", MongoDB_URI ? "YES" : "NO");
console.log("QSTASH_TOKEN Loaded:", QSTASH_TOKEN ? "YES" : "NO");
console.log("SERVER_URL Loaded:", SERVER_URL ? "YES" : "NO");
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config();

// Inisialisasi AI Client
const ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Export dengan benar untuk ESM
export { ai };

import express from "express";
import bodyParser from "body-parser";
import { ai } from "./config/gemini.js";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("chat", { messages: [] });
});

app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;

  try {
    const model = ai.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent(userMessage);
    const reply = result.response.text();
    res.json({ reply });
  } catch (err) {
    console.error("Gemini API Error:", err.message);
    res.json({ reply: "⚠️ " + err.message });
  }
});

app.listen(3000, () =>
  console.log("🚀 Chatbot Gemini running on http://localhost:3000")
);

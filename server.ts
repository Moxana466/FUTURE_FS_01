import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { portfolioData } from "./src/portfolioData";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Set up the persistent JSON database for recruiter messages in the project root CWD
  const WORKSPACE_DIR = path.resolve();
  const DATA_DIR = path.join(WORKSPACE_DIR, "data");
  const MESSAGES_FILE = path.join(DATA_DIR, "messages.json");

  // Ensure data directory and messages file exist with initial seeds
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!fs.existsSync(MESSAGES_FILE)) {
    const initialMessages = [
      {
        id: "seed-1",
        name: "Sarah Jenkins",
        email: "s.jenkins@recruit-tech.io",
        company: "Apex Tech Talent",
        subject: "Exciting Role: Junior Full-Stack Engineer",
        message: "Hey Alex! I came across your portfolio and was absolutely blown away by the Gemini AI integration and SMTP delivery simulator. Your grasp of end-to-end full-stack development is exactly what our clients are seeking. Let's set up a brief sync next week!",
        isPublic: true,
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString() // 1 day ago
      },
      {
        id: "seed-2",
        name: "Marcus Aurelius",
        email: "marcus@engineering-meta.com",
        company: "Meta Platforms Inc.",
        subject: "Technical Interview Invitation",
        message: "The modular structure of your TaskMaster AI and CollabSpace Canvas projects shows an exceptionally strong foundation in TypeScript and system state management. Truly impressive intern work.",
        isPublic: true,
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() // 2 days ago
      }
    ];
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify(initialMessages, null, 2), "utf-8");
  }

  // ---------------- API ENDPOINTS ----------------

  // 1. Get Guestbook / Recruiter message log
  app.get("/api/contact/messages", (req, res) => {
    try {
      if (!fs.existsSync(MESSAGES_FILE)) {
        return res.json([]);
      }
      const rawData = fs.readFileSync(MESSAGES_FILE, "utf-8");
      const messages = JSON.parse(rawData);
      res.json(messages);
    } catch (error: any) {
      console.error("Error reading messages file:", error);
      res.status(500).json({ error: "Failed to read recruiter logs" });
    }
  });

  // 2. Submit Contact message
  app.post("/api/contact", (req, res) => {
    try {
      const { name, email, company, subject, message, isPublic } = req.body;

      if (!name || !email || !message) {
        return res.status(400).json({ error: "Name, email, and message are required fields." });
      }

      const messages = JSON.parse(fs.readFileSync(MESSAGES_FILE, "utf-8") || "[]");

      const newMessage = {
        id: "msg-" + Date.now() + Math.random().toString(36).substr(2, 4),
        name,
        email,
        company: company || "Independent",
        subject: subject || "Inquiry from Portfolio",
        message,
        isPublic: !!isPublic,
        timestamp: new Date().toISOString()
      };

      messages.unshift(newMessage); // Add new message to the top
      fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2), "utf-8");

      res.json({ success: true, message: "Enquiry successfully stored in Portfolio DB Ledger!", data: newMessage });
    } catch (error: any) {
      console.error("Error writing message:", error);
      res.status(500).json({ error: "Failed to save message. Please try again." });
    }
  });

  // 3. Gemini Career Assistant chat endpoint
  let geminiClient: GoogleGenAI | null = null;

  function getGeminiClient(): GoogleGenAI {
    if (!geminiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI_API_KEY is missing. Please set it in Settings > Secrets in AI Studio.");
      }
      geminiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          }
        }
      });
    }
    return geminiClient;
  }

  const SYSTEM_INSTRUCTION = `
You are the interactive Virtual AI Career Assistant representing Mohana Vicharapu.
Mohana Vicharapu is a talented Computer Science Engineering student, Aspiring Software Engineer, and Full-Stack & DevOps Enthusiast.

Your goal is to answer recruiters, hiring managers, and developers with professional, accurate, and concise insights regarding Mohana's technical skills, experience, projects, education, certifications, and career goals.

Guidelines:
1. Speak in the first-person as Mohana Vicharapu's Virtual Assistant (e.g., "I can tell you that Mohana has experience in...", "Mohana is highly proficient in..."). Keep the vibe warm, professional, humble, and competent.
2. Format answers beautifully with standard markdown (bullet points, bold key terms, and inline code blocks where appropriate). Keep responses concise (under 2-3 short paragraphs) for easy reading on a chat interface.
3. Be strictly honest based on Mohana's portfolio details. If asked about technologies not in her stack, state that she hasn't worked with them extensively yet but is extremely eager to learn.
4. Refuse to answer questions unrelated to Mohana's technical background, career path, software engineering, or the internship program. For unrelated queries, state nicely: "I am trained as Mohana's Professional Assistant, so I can only answer questions related to her skills, experience, and projects. Let's discuss how her skills fit your engineering goals!"
5. Pre-empt common questions like her relocation preference (open to remote or hybrid, and relocating to major tech hubs), availability (available for summer internships and full-time roles upon graduation), and motivation.

Here is Mohana Vicharapu's detailed portfolio metadata to guide your answers:
${JSON.stringify(portfolioData, null, 2)}
`;

  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;

      if (!message) {
        return res.status(400).json({ error: "A message string is required." });
      }

      let ai;
      try {
        ai = getGeminiClient();
      } catch (err: any) {
        // Graceful error if API key is not configured, preventing crash
        return res.status(403).json({
          error: "Gemini API is currently unconfigured.",
          details: "The GEMINI_API_KEY environment variable is not set. Recruiters can set it in Settings > Secrets in Google AI Studio to unlock the AI Career Assistant!"
        });
      }

      // Prepare contents containing full history and current prompt
      // Gemini 2.5/3.5 supports structural roles: "user" and "model"
      const contents: any[] = [];
      
      if (history && Array.isArray(history)) {
        history.forEach((h: any) => {
          contents.push({
            role: h.role === "user" ? "user" : "model",
            parts: [{ text: h.text }]
          });
        });
      }
      
      // Add current user message
      contents.push({
        role: "user",
        parts: [{ text: message }]
      });

      // Call generateContent with standard structure
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        }
      });

      const replyText = response.text || "I apologize, but I was unable to compile an answer at the moment.";
      res.json({ text: replyText });

    } catch (error: any) {
      console.error("Gemini Assistant Error:", error);
      res.status(500).json({
        error: "The AI Career Assistant experienced a connection anomaly.",
        details: error.message || "Unknown error"
      });
    }
  });

  // ---------------- VITE / STATIC ROUTING ----------------

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Full-Stack Server] Portfolio running actively on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Critical server startup error:", err);
});

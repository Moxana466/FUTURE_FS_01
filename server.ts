/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { initializeApp } from "firebase/app";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs, 
  updateDoc, 
  doc, 
  getDoc, 
  query, 
  orderBy, 
  setDoc 
} from "firebase/firestore";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Initialize Firebase using the provisioned applet configuration
const configPath = path.join(process.cwd(), "firebase-applet-config.json");
let firebaseConfig: any = {};
try {
  if (fs.existsSync(configPath)) {
    const fileContents = fs.readFileSync(configPath, "utf-8");
    firebaseConfig = JSON.parse(fileContents);
    console.log("Firebase config loaded successfully for Project:", firebaseConfig.projectId);
  } else {
    console.error("firebase-applet-config.json not found at:", configPath);
  }
} catch (err) {
  console.error("Error reading firebase-applet-config.json:", err);
}

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp, firebaseConfig.firestoreDatabaseId || "(default)");

// Initialize Gemini API client securely on the server
// Note: User-Agent set to 'aistudio-build' for AI Studio telemetry
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  const ADMIN_PASSCODE = process.env.ADMIN_PASSCODE || "admin2026";

  // Auth Middleware
  function requireAdminAuth(req: express.Request, res: express.Response, next: express.NextFunction) {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ error: "Unauthorized: Missing authentication header." });
    }
    const token = authHeader.replace("Bearer ", "").trim();
    if (token !== ADMIN_PASSCODE) {
      return res.status(401).json({ error: "Unauthorized: Invalid passcode." });
    }
    next();
  }

  // API Route: Admin Authentication / Passcode check
  app.post("/api/auth/login", (req, res) => {
    const { passcode } = req.body;
    if (!passcode) {
      return res.status(400).json({ error: "Passcode is required." });
    }
    if (passcode === ADMIN_PASSCODE) {
      return res.json({ success: true, token: ADMIN_PASSCODE });
    } else {
      return res.status(401).json({ error: "Invalid admin passcode." });
    }
  });

  // API Route: Public Lead Submission (Contact Form)
  app.post("/api/leads", async (req, res) => {
    try {
      const { name, email, phone, company, source, message, budget } = req.body;

      if (!name || !email || !message) {
        return res.status(400).json({ error: "Name, email, and message are required fields." });
      }

      const newLead = {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: (phone || "").trim(),
        company: (company || "").trim() || "Independent",
        source: source || "Website Form",
        message: message.trim(),
        budget: budget || "Not specified",
        status: "new",
        notes: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        aiAnalysis: null
      };

      // Save to Firestore
      const leadsCol = collection(db, "leads");
      const docRef = await addDoc(leadsCol, newLead);

      const savedLead = {
        id: docRef.id,
        ...newLead
      };

      return res.status(201).json(savedLead);
    } catch (error: any) {
      console.error("Error creating lead:", error);
      return res.status(500).json({ error: "Internal server error saving lead." });
    }
  });

  // API Route: Secure Lead Retrieval (Admin Panel)
  app.get("/api/leads", requireAdminAuth, async (req, res) => {
    try {
      const leadsCol = collection(db, "leads");
      // Read all leads (simple order by createdAt desc)
      const q = query(leadsCol, orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);

      const leads: any[] = [];
      querySnapshot.forEach((doc) => {
        leads.push({
          id: doc.id,
          ...doc.data()
        });
      });

      return res.json(leads);
    } catch (error: any) {
      console.error("Error fetching leads:", error);
      return res.status(500).json({ error: "Internal server error fetching leads." });
    }
  });

  // API Route: Secure Lead Update (Admin Panel)
  app.put("/api/leads/:id", requireAdminAuth, async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;

      // Extract only allowed fields
      const { status, notes, aiAnalysis } = updates;
      
      const updateData: any = {
        updatedAt: new Date().toISOString()
      };

      if (status !== undefined) updateData.status = status;
      if (notes !== undefined) updateData.notes = notes;
      if (aiAnalysis !== undefined) updateData.aiAnalysis = aiAnalysis;

      const leadDocRef = doc(db, "leads", id);
      const leadSnap = await getDoc(leadDocRef);

      if (!leadSnap.exists()) {
        return res.status(404).json({ error: "Lead not found." });
      }

      await updateDoc(leadDocRef, updateData);

      const updatedLead = {
        id,
        ...leadSnap.data(),
        ...updateData
      };

      return res.json(updatedLead);
    } catch (error: any) {
      console.error("Error updating lead:", error);
      return res.status(500).json({ error: "Internal server error updating lead." });
    }
  });

  // API Route: Secure AI Lead Analysis (Gemini)
  app.post("/api/leads/:id/ai-analyze", requireAdminAuth, async (req, res) => {
    try {
      const { id } = req.params;
      const leadDocRef = doc(db, "leads", id);
      const leadSnap = await getDoc(leadDocRef);

      if (!leadSnap.exists()) {
        return res.status(404).json({ error: "Lead not found." });
      }

      const lead = leadSnap.data() as any;

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ error: "Gemini API key is not configured on the server." });
      }

      console.log(`Analyzing lead ${id} with Gemini API...`);

      // Construct a highly descriptive prompt for the AI to analyze the lead and draft follow-up
      const responseSchema = {
        type: Type.OBJECT,
        properties: {
          score: { 
            type: Type.INTEGER, 
            description: "Conversion probability score from 1 to 100 based on lead details (higher score means higher intent, reasonable budget, clear request)." 
          },
          summary: { 
            type: Type.STRING, 
            description: "A highly concise 1-sentence executive summary of the lead's inquiry and primary requirement." 
          },
          sentiment: { 
            type: Type.STRING, 
            description: "Tone of the message. Must be exactly 'positive', 'neutral', or 'negative'." 
          },
          keyRequirements: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "An array of critical requirements or services they requested (e.g., E-commerce, Rebranding, Urgently needed, CRM integration, etc.)."
          },
          recommendedNextStep: { 
            type: Type.STRING, 
            description: "An actionable professional sales follow-up recommendation." 
          },
          emailDraft: { 
            type: Type.STRING, 
            description: "A customized, warm, professional follow-up email response addressing them by name, referencing their company, budget level, and inquiry details, and offering next steps (like a brief chat)." 
          }
        },
        required: ["score", "summary", "sentiment", "keyRequirements", "recommendedNextStep", "emailDraft"]
      };

      const prompt = `
        You are a highly professional sales director and lead strategist. 
        Analyze the following incoming client lead detail from our website form and generate structured sales insights and a beautiful follow-up email draft.

        Lead Information:
        - Name: ${lead.name}
        - Company: ${lead.company}
        - Lead Source: ${lead.source}
        - Budget Range: ${lead.budget}
        - Message / Inquiry:
        "${lead.message}"

        Generate:
        1. A lead quality score (1-100) based on budget suitability, clarity of goals, and customer interest.
        2. A 1-sentence executive summary of their core needs.
        3. Sentiment analysis of their message (positive, neutral, negative).
        4. A clean bullet list of up to 4 key requirements identified in their text.
        5. A tactical "recommended next step" for the CRM admin.
        6. A personalized follow-up email draft written in a friendly yet premium corporate tone. Address them directly by name, reference their company/project, validate their budget, outline how we can solve their exact requirement, and close with an invitation for a 15-minute introductory call. Do not use generic placeholders.
      `;

      const aiResponse = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: responseSchema,
          temperature: 0.2
        }
      });

      const responseText = aiResponse.text?.trim() || "{}";
      const analysisResult = JSON.parse(responseText);

      // Save the analysis result back to Firestore
      await updateDoc(leadDocRef, {
        aiAnalysis: analysisResult,
        updatedAt: new Date().toISOString()
      });

      return res.json({
        id,
        ...lead,
        aiAnalysis: analysisResult,
        updatedAt: new Date().toISOString()
      });
    } catch (error: any) {
      console.error("Error analyzing lead with Gemini:", error);
      return res.status(500).json({ error: "Internal server error running AI analysis: " + (error.message || error) });
    }
  });

  // Setup Vite Dev Server / Static Files Serve
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Mounted Vite middleware (Development Mode)");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static production assets from:", distPath);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Client Lead CRM Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Critical: Failed to start CRM server:", err);
});

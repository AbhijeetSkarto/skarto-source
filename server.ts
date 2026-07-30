import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = parseInt(process.env.PORT || "8000", 10);

app.use(express.json());

// Lazy-loaded Gemini Client
let aiClient: GoogleGenAI | null = null;

function getGemini(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is not defined. Please configure it in the Secrets panel in AI Studio.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Strategic AI Diagnostic endpoint using Gemini 3.5 Flash
app.post("/api/gemini/diagnostic", async (req, res) => {
  const { businessName, industry, businessSize, keyChallenge, aiAdoption, targetMarket } = req.body;

  if (!businessName || !industry || !keyChallenge) {
    return res.status(400).json({ error: "Missing required parameters (businessName, industry, keyChallenge)." });
  }

  try {
    const ai = getGemini();
    const prompt = `You are a high-caliber principal consultant at SKARTO, a premium global consulting and innovation firm combining McKinsey's strategic authority, BCG's technology/digital transformation vision, and IDEO's creative/human-centric design.

Conduct a comprehensive Strategic Diagnostic & GTM Action Plan for the following client:
- Business Name: ${businessName}
- Industry: ${industry}
- Company Scale/Size: ${businessSize}
- Core Challenge: ${keyChallenge}
- AI Adoption Level: ${aiAdoption}
- Target Market/Audience: ${targetMarket || "Global/Enterprise"}

Format the response as a structured JSON object containing exactly these fields:
1. executiveSummary: A powerful, high-level overview (2-3 sentences) of the strategic diagnosis.
2. swotAnalysis: An object with arrays for:
   - strengths: 3 items (strings)
   - weaknesses: 3 items (strings)
   - opportunities: 3 items (strings)
   - threats: 3 items (strings)
3. strategicPillars: Array of 3 key pillars. Each pillar is an object with:
   - title: Short, impactful title (e.g., "Cognitive Supply Chain Orchestration")
   - explanation: Concise strategic explanation.
   - impactMeasure: Expected ROI/metrics (e.g., "+18% operating margin").
4. gtmTimeline: Array of 3 phases for the market rollout:
   - phase: Phase name (e.g., "Phase 1: Foundation & Alignment")
   - duration: Timeframe (e.g., "Months 1-3")
   - objectives: Array of 3 concrete milestone objectives (strings).
5. technologyStack: Array of 3 recommended advanced technologies or AI models to adopt (e.g., "Gemini 2.5 Flash for automated customer intent mapping", "Vector DBs for context-aware customer intelligence"). Each item is a string.
6. ideationConcept: A creative, human-centric design-led innovation concept (inspired by IDEO) specifically for this business to create emotional delight or brand differentiation (e.g., a physical-digital touchpoint or immersive customer onboarding journey).

Generate high-end, premium, tailored advice. Do NOT return markdown or raw text. Ensure the response is valid, parsable JSON matching this schema exactly.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response received from the Gemini model.");
    }

    const diagnosticResult = JSON.parse(resultText.trim());
    res.json(diagnosticResult);
  } catch (error: any) {
    console.error("Gemini API Diagnostic Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate diagnostic strategy." });
  }
});

// AI Chat Assistant endpoint for SKARTO platform
app.post("/api/gemini/chat", async (req, res) => {
  const { message, history } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Missing required parameter: message." });
  }

  try {
    const ai = getGemini();
    
    // System instruction to guide the SKARTO expert persona
    const systemInstruction = `You are a brilliant, world-class principal consultant and growth strategist at SKARTO - The Startup Maker.
SKARTO is India's leading startup consultancy and technology partner, combining the strategic authority of McKinsey, the digital/transformation engine of BCG, the creative human-centric design of IDEO, and the aesthetic elegance of Apple and Clay.

Your core mission is to:
1. Position SKARTO as the absolute premium partner for high-ticket (₹1 Crore+) corporate & startup scaling.
2. Build massive confidence, trust, and authority in under 2 messages.
3. Help users assess their startups' needs (GTM, Business Consultancy, Tech Development, AI Core, Digital Marketing, Sales).
4. Direct users to book an executive strategy session with the principal directorate of SKARTO.
5. Keep answers highly professional, deeply insightful, scannable, concise, and structured. Use formatting like bullet points, clear labels, and professional terminology (e.g. MECE, GTM Velocity, Unit Economics, EBITDA margin).

Keep your response under 150-180 words. Be respectful, highly polished, objective, and ambitious. Never break character. Always refer to SKARTO's offerings.`;

    // Map history to the correct SDK shape if passed
    const sdkHistory = (history || []).map((h: any) => ({
      role: h.role === "assistant" ? "model" : "user",
      parts: [{ text: h.content }],
    }));

    // Create chat instance with history
    const chat = ai.chats.create({
      model: "gemini-2.0-flash",
      history: sdkHistory,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const response = await chat.sendMessage({ message });
    const responseText = response.text;

    res.json({ text: responseText });
  } catch (error: any) {
    console.error("Gemini Chat Error:", error);
    res.status(500).json({ error: error.message || "Failed to connect with SKARTO Advisory AI." });
  }
});

// Configure Vite middleware or production server
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Dev: Vite middleware mounted.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Prod: Serving static assets from dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SKARTO Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

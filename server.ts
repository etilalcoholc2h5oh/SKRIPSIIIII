import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import fs from "fs";
import { GoogleGenAI } from "@google/genai";
import crypto from "crypto";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini API
  let ai: GoogleGenAI | null = null;
  try {
    if (process.env.GEMINI_API_KEY) {
      ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    }
  } catch (e) {
    console.error("Failed to initialize Gemini:", e);
  }

  // Simple In-Memory Cache to reduce API calls
  const apiCache = new Map<string, { result: string, timestamp: number }>();
  const CACHE_TTL = 1000 * 60 * 60 * 24; // 24 hours
  
  function getCacheKey(prompt: string): string {
    return crypto.createHash('md5').update(prompt).digest('hex');
  }

  async function generateWithCache(prompt: string, model: string = "gemini-2.5-flash", customApiKey?: string): Promise<string> {
    let currentAi = ai;
    if (customApiKey) {
      currentAi = new GoogleGenAI({ apiKey: customApiKey });
    }
    
    if (!currentAi) throw new Error("AI tidak tersedia (API Key belum diatur. Silakan atur di menu Pengaturan)");
    
    const key = getCacheKey(prompt + model);
    const cached = apiCache.get(key);
    
    // Return cached if valid
    if (cached && (Date.now() - cached.timestamp < CACHE_TTL)) {
      console.log("Serving from cache! Saving API Quota.");
      return cached.result;
    }

    // Otherwise call API
    try {
      const response = await currentAi.models.generateContent({
        model: model,
        contents: prompt
      });
      
      const resultText = response.text || "";
      
      // Save to cache
      apiCache.set(key, { result: resultText, timestamp: Date.now() });
      
      // Simple cleanup if cache gets too big (prevent memory leak)
      if (apiCache.size > 1000) {
        const oldestKey = apiCache.keys().next().value;
        if (oldestKey) apiCache.delete(oldestKey);
      }
      
      return resultText;
    } catch (err: any) {
      if (err.status === 429 || err.message?.includes("429") || err.message?.includes("quota")) {
        throw new Error("Maaf, limit penggunaan AI sedang penuh. Silakan coba lagi dalam beberapa menit, atau gunakan API Key Anda sendiri di menu pengaturan.");
      }
      throw err;
    }
  }

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Kitabah Touch API" });
  });

  const historyFile = path.join(process.cwd(), 'data_history.json');
  app.post("/api/sync", (req, res) => {
    try {
      fs.writeFileSync(historyFile, JSON.stringify(req.body, null, 2));
      res.json({ status: "ok" });
    } catch (err) {
      res.status(500).json({ error: "Failed to sync" });
    }
  });

  app.get("/api/sync", (req, res) => {
    try {
      if (fs.existsSync(historyFile)) {
        const data = fs.readFileSync(historyFile, "utf-8");
        res.json(JSON.parse(data));
      } else {
        res.json([]);
      }
    } catch (err) {
      res.status(500).json({ error: "Failed to load" });
    }
  });

  // AI Routes
  app.post("/api/ai/evaluate", async (req, res) => {
    try {
      const { text, theme, customApiKey } = req.body;
      const prompt = `Sebagai guru bahasa Arab, evaluasi karangan siswa Madrasah Aliyah berikut berdasarkan tema "${theme}".\n\nKarangan: "${text}"\n\nBerikan evaluasi singkat dalam bahasa Indonesia mencakup:\n1. Koreksi Nahwu/Sharaf dan Imla' jika ada.\n2. Saran perbaikan kosakata (Mufradat).\n3. Apresiasi atau saran umum terkait kesesuaian isi.\nFormat output sebaiknya menggunakan bullet points.`;
      
      const result = await generateWithCache(prompt, "gemini-2.5-flash", customApiKey);
      res.json({ result });
    } catch (err: any) {
      console.error("Evaluate error:", err);
      res.status(500).json({ error: "Gagal mendapatkan evaluasi AI: " + (err.message || "") });
    }
  });

  app.post("/api/ai/rubric", async (req, res) => {
    try {
      const { text, theme, customApiKey } = req.body;
      const prompt = `Sebagai pakar penilaian Insya' Muwajjah (bahasa Arab) tingkat Madrasah Aliyah, lakukan penilaian analitis terhadap karangan siswa pada tema "${theme}".
Karangan: "${text}"

Berikan penilaian 4 aspek rubrik (skor integer masing-masing 0 - 25):
1. Fikrah (Kesesuaian Isi & Gagasan): 0 - 25
2. Tarkib (Struktur Kalimat & Kaidah Nahwu): 0 - 25
3. Mufradat (Kekayaan & Ketepatan Kosakata): 0 - 25
4. Imla (Ejaan, Penulisan Huruf & Harakat): 0 - 25

Dan berikan ulasan evaluasi singkat konstruktif dalam bahasa Indonesia.
KEMBALIKAN HANYA FORMAT JSON MURNI TANPA MARKDOWN BACKTICKS seperti ini:
{
  "fikrah": 22,
  "tarkib": 21,
  "mufradat": 23,
  "imla": 22,
  "total": 88,
  "feedback": "Koreksi dan saran perbaikan..."
}`;
      
      const rawResult = await generateWithCache(prompt, "gemini-2.5-flash", customApiKey);
      let parsed = null;
      try {
        const cleanJson = rawResult.replace(/```json/g, '').replace(/```/g, '').trim();
        parsed = JSON.parse(cleanJson);
      } catch (pe) {
        parsed = {
          fikrah: 20,
          tarkib: 20,
          mufradat: 20,
          imla: 20,
          total: 80,
          feedback: rawResult
        };
      }
      res.json({ result: parsed });
    } catch (err: any) {
      console.error("Rubric error:", err);
      res.status(500).json({ error: "Gagal mendapatkan penilaian rubrik: " + (err.message || "") });
    }
  });

  app.post("/api/ai/harakat", async (req, res) => {
    try {
      const { text, customApiKey } = req.body;
      const prompt = `Berikan harakat lengkap (tashkil) pada teks Arab gundul berikut dengan kaidah nahwu dan sharaf yang benar.\nHanya kembalikan teks Arab berharakatnya saja tanpa penjelasan apapun.\n\nTeks: "${text}"`;
      
      const result = await generateWithCache(prompt, "gemini-2.5-flash", customApiKey);
      res.json({ result });
    } catch (err: any) {
      console.error("Harakat error:", err);
      res.status(500).json({ error: "Gagal memproses teks: " + (err.message || "") });
    }
  });

  app.post("/api/ai/suggest", async (req, res) => {
    try {
      const { text, theme, customApiKey } = req.body;
      const prompt = `Seorang siswa sedang menulis karangan bahasa Arab tentang "${theme}". Tulisannya sejauh ini: "${text}"\n\nBerikan 2 ide kalimat bahasa Arab selanjutnya (lengkap dengan harakat) yang bisa ia gunakan untuk melanjutkan karangan ini, beserta terjemahan bahasa Indonesianya.`;
      
      const result = await generateWithCache(prompt, "gemini-2.5-flash", customApiKey);
      res.json({ result });
    } catch (err: any) {
      console.error("Suggest error:", err);
      res.status(500).json({ error: "Gagal mendapatkan saran: " + (err.message || "") });
    }
  });

  app.post("/api/ai/fix", async (req, res) => {
    try {
      const { text, customApiKey } = req.body;
      const prompt = `Perbaiki kesalahan tata bahasa (nahwu, sharaf, imla) pada teks bahasa Arab berikut tanpa mengubah makna aslinya secara drastis. Hanya kembalikan teks bahasa Arab yang sudah diperbaiki tanpa penjelasan apapun.\n\nTeks: "${text}"`;
      
      const result = await generateWithCache(prompt, "gemini-2.5-flash", customApiKey);
      res.json({ result });
    } catch (err: any) {
      console.error("Fix error:", err);
      res.status(500).json({ error: "Gagal memperbaiki teks: " + (err.message || "") });
    }
  });

  app.post("/api/ai/translate", async (req, res) => {
    try {
      const { text, customApiKey } = req.body;
      const prompt = `Terjemahkan teks bahasa Arab berikut ke dalam bahasa Indonesia yang baik dan benar.\n\nTeks: "${text}"`;
      
      const result = await generateWithCache(prompt, "gemini-2.5-flash", customApiKey);
      res.json({ result });
    } catch (err: any) {
      console.error("Translate error:", err);
      res.status(500).json({ error: "Gagal menerjemahkan teks: " + (err.message || "") });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

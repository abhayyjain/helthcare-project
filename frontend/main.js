import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 8001;

// 🔐 API KEY (SECURE)
const GNEWS_API_KEY = process.env.GNEWS_API_KEY;

app.get("/news", async (req, res) => {
  try {
    const url = `https://gnews.io/api/v4/search?q=healthcare&lang=en&token=${GNEWS_API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();

    res.json(
      data.articles.map(a => ({
        title: a.title,
        description: a.description,
        date: a.publishedAt.split("T")[0]
      }))
    );
  } catch (err) {
    res.status(500).json({ error: "News fetch failed" });
  }
});

app.listen(PORT, () =>
  console.log("✅ Backend running on http://127.0.0.1:8001")
);
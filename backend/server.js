import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import reportRoutes from "./routes/reportRoutes.js";
import { createVectorStore } from "./rag/ragService.js";
import questionRoutes from "./routes/questionRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", questionRoutes);
app.use("/api", reportRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Backend Running 🚀",
  });
});

const PORT = process.env.PORT || 5000;
await createVectorStore();

console.log("✅ Knowledge Base Ready");
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
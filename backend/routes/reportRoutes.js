import express from "express";
import { generateReport } from "../services/reportService.js";

const router = express.Router();

router.post("/analyze", async (req, res) => {

  
  try {
  
    const { interest, level, answers } = req.body;

    const report = await generateReport(
      interest,
      level,
      answers
    );

    res.json({
      success: true,
      report,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
});

export default router;
import express from "express";
import { generateQuestions } from "../services/questionService.js";

const router = express.Router();

router.post("/generate-questions", async (req, res) => {
  try {

    const { interest, level } = req.body;

    const questions = await generateQuestions(
      interest,
      level
    );

    res.json({
      success: true,
      questions,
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
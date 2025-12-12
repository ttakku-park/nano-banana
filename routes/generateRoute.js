const express = require("express");
const router = express.Router();
const { generateImage } = require("../controllers/generateController");
const { testGemini } = require("../services/geminiService");

// GET 테스트용
router.get("/", (req, res) => {
  res.send("Express 서버 정상 동작 중!");
});

// POST 실제 이미지 생성 요청
router.post("/generate", generateImage);

module.exports = router;

// Gemini API 테스트
router.get("/test", async (req, res) => {
  try {
    const text = await testGemini();
    res.send(text);
  } catch (err) {
    console.error(err);
    res.status(500).send("Gemini 호출 실패");
  }
});
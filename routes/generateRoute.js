const express = require("express");
const router = express.Router();
const { generateImage } = require("../controllers/generateController");
const { testGemini } = require("../services/geminiService");
const multer = require("multer");

// 이미지 업로드용 multer 설정
const upload = multer({ dest: "uploads/" });

// GET 테스트용
router.get("/", (req, res) => {
  res.send("Express 서버 정상 동작 중!");
});

router.post(
  "/generate",
  upload.array("images", 3), // 프론트에서 images 필드로 3개 보냄
  generateImage
);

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
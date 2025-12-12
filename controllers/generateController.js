const { requestNanoBanana } = require("../services/nanobananaService");

exports.generateImage = async (req, res) => {
  try {
    const prompt = req.body.prompt;
    const images = req.files; // 업로드된 이미지 파일들

    if (!prompt) {
      return res.status(400).json({ error: "prompt가 필요합니다." });
    }

    const result = await requestNanoBanana(prompt, images);

    res.status(200).json({
      success: true,
      image: result, // Base64 or URL
    });
  } catch (error) {
    console.error("이미지 생성 오류:", error);
    res.status(500).json({ error: "이미지 생성 실패" });
  }
};

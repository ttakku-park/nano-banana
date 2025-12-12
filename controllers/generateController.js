const { callNanoAPI } = require("../services/nanobananaService");
const { success, error } = require("../utils/responseHelper");

exports.generateImage = async (req, res) => {
  try {
    const { prompt, images } = req.body; // 프론트에서 받은 데이터

    if (!prompt) {
      return res.status(400).json(error("prompt가 없습니다."));
    }

    const result = await callNanoAPI(prompt, images);

    return res.json(success(result));
  } catch (err) {
    console.error(err);
    return res.status(500).json(error("서버 오류 (Nanobanana API 실패)"));
  }
};

const fs = require("fs");
const axios = require("axios");

exports.requestNanoBanana = async (prompt, images) => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) throw new Error("GEMINI_API_KEY 환경변수 없음");

  // 업로드된 파일 → Base64 배열로 변환
  const base64Images = images.map((img) => {
    const fileData = fs.readFileSync(img.path, { encoding: "base64" });
    return `data:image/png;base64,${fileData}`;
  });

  // 나노바나나 Pro API 요청 형태 (문서 기준)
  const body = {
    prompt: prompt,
    images: base64Images,
    model: "gemini-3-pro-image", // 사용 모델명
  };

  const response = await axios.post(
    "https://api.nanobanana.ai/v1/generate",
    body,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
    }
  );

  if (!response.data) {
    throw new Error("나노바나나 API 응답 없음");
  }

  // 생성된 이미지 Base64
  return response.data.image; // 또는 response.data.images[0]
};

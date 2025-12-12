const axios = require("axios");

exports.callNanoAPI = async (prompt, images) => {
  const url = "https://api.nanobanana.ai/generate"; // 예시 URL
  const apiKey = process.env.NANO_API_KEY;

  const response = await axios.post(
    url,
    { prompt, images },
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
    }
  );

  return response.data;
};

const axios = require("axios");

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

async function aiResponse(question) {
  if (!question || typeof question !== "string") {
    throw new Error("AI input must be a string question");
  }

  const url =
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`;

  try {
    const response = await axios.post(
      url,
      {
        contents: [
          {
            parts: [{ text: question }]
          }
        ]
      },
      {
        headers: {
          "Content-Type": "application/json"
        },
        timeout: 10000
      }
    );

    const answer =
      response.data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!answer) {
      throw new Error("Empty AI response");
    }

    return answer.trim().split(/\s+/)[0];

  } catch (err) {
    console.error("Gemini error:", err.response?.data || err.message);

    return "Unavailable";
  }
}

module.exports = aiResponse;

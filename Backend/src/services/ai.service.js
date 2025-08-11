// ai.service.js
const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function getChatResponse(userMessage) {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      systemInstruction: "You are a helpful chatbot that always answers concisely and formats key points in **bold**. and do not give any other things just the main content of response"
    });

    const result = await model.generateContent(userMessage);
    return result.response.text();

  } catch (error) {
    console.error("Error in AI service:", error);
    return "Sorry, something went wrong.";
  }
}

module.exports = { getChatResponse };

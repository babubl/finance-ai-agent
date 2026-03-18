import OpenAI from "openai";

export default async function handler(req, res) {

  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });

  try {

    const topicResponse = await client.responses.create({
      model: "gpt-4.1",
      input: "Generate one YouTube topic about personal finance in India."
    });

    const topic = topicResponse.output_text;

    const scriptResponse = await client.responses.create({
      model: "gpt-4.1",
      input: `Write a short YouTube script about: ${topic}`
    });

    res.status(200).json({
      topic,
      script: scriptResponse.output_text
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

}

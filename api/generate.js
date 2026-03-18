import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function handler(req, res) {

  try {

    // Step 1 — Generate topic
    const topicResponse = await client.responses.create({
      model: "gpt-4.1",
      input: `
Generate ONE YouTube topic about personal finance in India.

Focus:
EPF
SIP
Home Loans
Retirement

Return only the title.
`
    });

    const topic = topicResponse.output_text.trim();

    // Step 2 — Research + Script
    const scriptResponse = await client.responses.create({
      model: "gpt-4.1",
      input: `
Write a 2 minute YouTube script.

Topic:
${topic}

Structure:
Hook
Explanation
Numbers
Strategy
Conclusion

Audience: Indian investors.
`
    });

    const script = scriptResponse.output_text;

    const output = {
      topic,
      script,
      thumbnail_text: topic,
      description: "AI generated personal finance video",
      tags: [
        "personal finance india",
        "sip investing",
        "retirement planning",
        "epf india"
      ]
    };

    res.status(200).json(output);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

}

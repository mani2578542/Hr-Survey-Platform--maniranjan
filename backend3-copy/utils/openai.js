const axios = require('axios');

module.exports = async function generateInsight(responses) {
  const prompt = `Analyze these employee survey responses and provide insights about engagement, burnout etc:\n${JSON.stringify(responses)}`;
  const apiKey = process.env.OPENAI_API_KEY;
  const result = await axios.post(
    'https://api.openai.com/v1/chat/completions',
    {
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
    },
    { headers: { 'Authorization': `Bearer ${apiKey}` } }
  );
  return result.data.choices[0].message.content;
};

module.exports = async function generateGroupInsight(responses) {
  const prompt = `
You are an expert HR data analyst. Based on the following employee survey responses, provide a comprehensive insight summary for the entire group.

Instructions:
- Identify key themes or patterns in the responses.
- Highlight signs of engagement, burnout, dissatisfaction, or motivation.
- Point out any potential risks or areas of concern within the group.
- Provide actionable recommendations to HR or management based on these insights.
- Keep the language professional and easy to understand.

Survey Responses:
${JSON.stringify(responses, null, 2)}
`;

  const apiKey = process.env.OPENAI_API_KEY;
  const result = await axios.post(
    "https://api.openai.com/v1/chat/completions",
    {
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
    },
    {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
    }
  );

  return result.data.choices[0].message.content;
};
let messages = [
  {
    role: "system",
    content: "You are JARVIS. Smart, short, witty. Call user Sir."
  }
];

export default async function handler(req, res) {
  const { message } = req.body;

  messages.push({ role: "user", content: message });

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer YOUR_API_KEY`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: messages
    })
  });

  const data = await response.json();
  const reply = data.choices[0].message.content;

  messages.push({ role: "assistant", content: reply });

  res.status(200).json({ reply });
}
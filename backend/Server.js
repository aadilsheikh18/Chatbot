const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Simple AI-friendly response logic
app.post('/chat', (req, res) => {
  const userMessage = req.body.message;

  let reply = "I'm just a simple chatbot!";
  if (userMessage.toLowerCase().includes("hello")) {
    reply = "Hi Aadil! How are you today?";
  } else if (userMessage.toLowerCase().includes("bye")) {
    reply = "Goodbye! Talk to you soon.";
  } else {
    reply = "That's interesting! Tell me more.";
  }

  res.json({ reply });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});

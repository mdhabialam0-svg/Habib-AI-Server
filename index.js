
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
  res.send("Habib AI Story Studio Server Online!");
});

app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Habib AI Server Online"
  });
});

app.post("/generate", async (req, res) => {
  try {
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        success: false,
        message: "GROQ_API_KEY Render Environment में सेट नहीं है।"
      });
    }

    const prompt = String(req.body.prompt || req.body.topic || "").trim();
    const language = req.body.language || "Hindi";
    const duration = Number(req.body.duration || 5);

    if (!prompt) {
      return res.status(400).json({
        success: false,
        message: "कहानी का विषय लिखें।"
      });
    }

    const minutes = Math.min(10, Math.max(1, duration));

    const aiResponse = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-20b",
          messages: [
            {
              role: "system",
              content: "You are Habib AI Story Writer. Write original, engaging stories with clear scenes, natural dialogues, suspense, emotions and character actions. If Hindi is requested, write in natural Hindi. Do not give a summary. Write the complete story."
            },
            {
              role: "user",
              content: `मेरे लिए ${minutes} मिनट की ${language} कहानी लिखो।
विषय: ${prompt}

कहानी में:
1. शुरुआत आकर्षक हो।
2. सभी पात्रों के नाम और पहचान स्पष्ट हों।
3. हर दृश्य का विवरण हो।
4. सही और स्वाभाविक संवाद हों।
5. पात्रों की गतिविधियाँ और भावनाएँ बताओ।
6. बीच में सस्पेंस हो।
7. अंत अच्छा और पूरा हो।
8. कहानी को दृश्य-दर-दृश्य लिखो।`
            }
          ],
          max_completion_tokens: 4096,
          reasoning_effort: "low"
        })
      }
    );

    const data = await aiResponse.json();

    if (!aiResponse.ok) {
      console.error("Groq API error:", data);
      return res.status(aiResponse.status).json({
        success: false,
        message: data.error?.message || "Groq AI से जवाब नहीं मिला।"
      });
    }

    const story = data.choices?.[0]?.message?.content;

    if (!story) {
      return res.status(500).json({
        success: false,
        message: "AI ने खाली जवाब दिया। दोबारा कोशिश करें।"
      });
    }

    return res.json({
      success: true,
      message: "Habib AI Story तैयार है!",
      story: story,
      text: story
    });

  } catch (error) {
    console.error("Story error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Server में समस्या हुई।"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("Habib AI Story Server Started on port " + PORT);
});

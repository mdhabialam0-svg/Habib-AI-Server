
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

// Home
app.get("/", (req, res) => {
  res.send("Habib AI Story Studio Server Online!");
});

// Health Check
app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Habib AI Server Online"
  });
});

// AI Story Generator
app.post("/generate", async (req, res) => {
  try {
    const { prompt, topic, language, duration } = req.body;

    const storyTopic = prompt || topic;

    if (!storyTopic || typeof storyTopic !== "string") {
      return res.status(400).json({
        success: false,
        message: "Please enter a story topic"
      });
    }

    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        success: false,
        message: "GROQ_API_KEY is missing in Render"
      });
    }

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-20b",
          messages: [
            {
              role: "system",
              content: `You are Habib AI Story Studio.
Create original, engaging stories.
Use Hindi language when requested.
Include:
1. Story title
2. Character descriptions
3. Separate scenes
4. Natural dialogues
5. Character movements
6. Narration
7. Emotional expressions
8. Scene-by-scene visual prompts
Make the story detailed and coherent.`
            },
            {
              role: "user",
              content: `Create a ${language || "Hindi"} story about:
${storyTopic}

Requested duration: ${duration || "5 minutes"}.
Write scene by scene with dialogues and character movements.`
            }
          ],
          max_completion_tokens: 4096,
          reasoning_effort: "low"
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        success: false,
        message: data.error?.message || "Groq API request failed"
      });
    }

    const story = data.choices?.[0]?.message?.content;

    if (!story) {
      return res.status(500).json({
        success: false,
        message: "AI returned an empty story"
      });
    }

    return res.json({
      success: true,
      message: "Story generated successfully",
      story: story,
      text: story
    });

  } catch (error) {
    console.error("AI Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Server error. Please try again."
    });
  }
});

// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("Habib AI Story Studio Started");
});

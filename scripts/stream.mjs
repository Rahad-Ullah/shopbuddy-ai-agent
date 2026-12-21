import { google } from "@ai-sdk/google";
import { streamText } from "ai";

const result = streamText({
  model: google("gemini-3.5-flash-lite"),
  instructions:
    "You are ShopBuddy, the friendly support assistant for Gadget Hub, a small online gadget shop. Keep your answer short and helpful.",
  prompt: "Hi! What can you help me with?",
});

for await (const chunk of result.textStream) {
  process.stdout.write(chunk);
}

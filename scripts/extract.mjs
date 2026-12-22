import { google } from "@ai-sdk/google";
import { generateText, Output } from "ai";
import z from "zod";

const email = `Hi there, I got my order ORD-1043 yesterday but the phone case is the wrong color. 
I ordered black but got a bright pink one. My cat loves it, I don't. Can I get money back? 
Thanks, Rahad`;

const { output } = await generateText({
  model: google("gemini-3.5-flash-lite"),
  output: Output.object({
    schema: z.object({
      orderId: z.string(),
      product: z.string(),
      reason: z.enum(["damaged", "wrong-item", "not-needed", "other"]),
      wantsRefund: z.boolean(),
    }),
  }),
  prompt: `Extract the return request from this customer email: \n\n${email}`,
});

console.log(output);

import { writeFileSync } from "node:fs";
import { openai } from "./openai";

export type TTSVoice = "alloy" | "echo" | "fable" | "onyx" | "nova" | "shimmer";

export async function generateSpeech(params: {
  text: string;
  voice: TTSVoice;
  outputFilePath: string;
}) {
  const { text, voice, outputFilePath } = params;

  const response = await openai.audio.speech.create({
    model: "gpt-4o-mini-tts",
    voice,
    input: text,
  });

  const buffer = Buffer.from(await response.arrayBuffer());
  writeFileSync(outputFilePath, buffer);
}
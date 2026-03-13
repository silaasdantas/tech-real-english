import { writeFileSync } from "node:fs";
import { openai } from "./services/openai";
import { buildEpisodePrompt } from "./prompts/episodePrompt";
import { CURRENT_EPISODE_ID, CURRENT_TOPIC } from "./config";
import { extractJsonObject } from "./utils/extractJson";
import { episodeSchema } from "./schemas/episodeSchema";
import { RunContext } from "./runContext";

async function generateValidatedEpisode(topic: string) {
  const prompt = buildEpisodePrompt(topic);

  const response = await openai.responses.create({
    model: "gpt-4.1-mini",
    input: prompt,
  });

  const rawContent = response.output_text;
  const jsonText = extractJsonObject(rawContent);
  const parsedJson = JSON.parse(jsonText);

  const result = episodeSchema.safeParse(parsedJson);

  if (!result.success) {
    console.error("Invalid episode structure:");
    console.error(JSON.stringify(result.error.format(), null, 2));
    throw new Error("Episode validation failed");
  }

  return result.data;
}

export async function runGenerateEpisode(context: RunContext) {
  const { episodeId, topic } = context;

  const maxAttempts = 3;
  let lastError: unknown;

  console.log("Episode ID:", episodeId);
  console.log("Topic:", topic);

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      console.log(`Generating episode... attempt ${attempt}/${maxAttempts}`);

      const validatedEpisode = await generateValidatedEpisode(topic);

      const finalEpisode = {
        ...validatedEpisode,
        id: episodeId,
        topic,
        level: "A2-B1" as const,
      };

      writeFileSync(
        `content/assets/scripts/${episodeId}.json`,
        JSON.stringify(finalEpisode, null, 2),
        "utf-8",
      );

      console.log(
        `Episode JSON generated and validated successfully: ${episodeId}`,
      );
      return;
    } catch (error) {
      lastError = error;
      console.error(`Attempt ${attempt} failed:`, error);
    }
  }

  throw lastError;
}

async function main() {
  await runGenerateEpisode({
    episodeId: CURRENT_EPISODE_ID,
    topic: CURRENT_TOPIC,
  });
}

if (require.main === module) {
  main().catch((error) => {
    console.error("Failed to generate episode:", error);
    process.exit(1);
  });
}

import { readFileSync, writeFileSync } from "node:fs";
import { normalizeEpisodeForTTS } from "./utils/normalizeEpisode";
import { Episode } from "./types/episode";
import { CURRENT_EPISODE_ID, CURRENT_TOPIC } from "./config";
import { RunContext } from "./runContext";

export async function runNormalizeEpisode(context: RunContext) {
  const inputPath = `content/assets/scripts/${context.episodeId}.json`;
  const outputPath = `content/assets/scripts/${context.episodeId}-normalized.json`;

  const rawContent = readFileSync(inputPath, "utf-8");
  const episode = JSON.parse(rawContent) as Episode;

  const normalizedEpisode = normalizeEpisodeForTTS(episode);

  writeFileSync(
    outputPath,
    JSON.stringify(normalizedEpisode, null, 2),
    "utf-8",
  );

  console.log(`Normalized episode created successfully: ${context.episodeId}`);
}

async function main() {
  await runNormalizeEpisode({
    episodeId: CURRENT_EPISODE_ID,
    topic: CURRENT_TOPIC,
  });
}

if (require.main === module) {
  main().catch((error) => {
    console.error("Failed to normalize episode:", error);
    process.exit(1);
  });
}

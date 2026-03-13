import { CURRENT_EPISODE_ID, CURRENT_TOPIC } from "./config";
import { runGenerateEpisode } from "./generateEpisode";
import { runNormalizeEpisode } from "./normalizeEpisode";
import { runGenerateAudio } from "./generateAudio";
import { runMergeAudio } from "./mergeAudio";

async function main() {
  const context = {
    episodeId: CURRENT_EPISODE_ID,
    topic: CURRENT_TOPIC,
  };

  console.log("Building episode with:");
  console.log("Episode ID:", context.episodeId);
  console.log("Topic:", context.topic);

  await runGenerateEpisode(context);
  await runNormalizeEpisode(context);
  await runGenerateAudio(context);
  await runMergeAudio(context);

  console.log("Full episode build completed successfully.");
}

main().catch((error) => {
  console.error("Failed to build full episode:", error);
  process.exit(1);
});

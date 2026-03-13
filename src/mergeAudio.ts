import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { execSync } from "node:child_process";
import { resolve } from "node:path";
import { CURRENT_EPISODE_ID, CURRENT_TOPIC } from "./config";
import { RunContext } from "./runContext";

interface ManifestItem {
  index: number;
  type: string;
  speaker: string;
  text: string;
  filePath: string;
}

function escapeForFfmpeg(path: string): string {
  return path.replace(/\\/g, "/").replace(/'/g, "'\\''");
}

export async function runMergeAudio(context: RunContext) {
  const manifestPath = resolve(
    `content/assets/audio/${context.episodeId}/manifest.json`,
  );
  const outputFile = resolve(
    `content/assets/audio/${context.episodeId}/${context.episodeId}-final.mp3`,
  );
  const listFile = resolve(
    `content/assets/audio/${context.episodeId}/audio-list.txt`,
  );
  const silenceFile = resolve("content/assets/audio/silence.mp3");

  if (!existsSync(manifestPath)) {
    throw new Error(`Manifest not found: ${manifestPath}`);
  }

  if (!existsSync(silenceFile)) {
    throw new Error(`Silence file not found: ${silenceFile}`);
  }

  const manifest: ManifestItem[] = JSON.parse(
    readFileSync(manifestPath, "utf-8"),
  );

  const lines: string[] = [];

  for (const item of manifest.sort((a, b) => a.index - b.index)) {
    const absoluteAudioPath = resolve(item.filePath);

    if (!existsSync(absoluteAudioPath)) {
      throw new Error(`Audio file not found: ${absoluteAudioPath}`);
    }

    lines.push(`file '${escapeForFfmpeg(absoluteAudioPath)}'`);
    lines.push(`file '${escapeForFfmpeg(silenceFile)}'`);
  }

  writeFileSync(listFile, lines.join("\n"), "utf-8");

  console.log("Merging audio with FFmpeg...");

  execSync(
    `ffmpeg -y -f concat -safe 0 -i "${listFile}" -acodec libmp3lame -q:a 2 "${outputFile}"`,
    { stdio: "inherit" },
  );

  console.log(`Episode created successfully: ${outputFile}`);
}

async function main() {
  await runMergeAudio({
    episodeId: CURRENT_EPISODE_ID,
    topic: CURRENT_TOPIC,
  });
}

if (require.main === module) {
  main().catch((error) => {
    console.error("Failed to merge audio:", error);
    process.exit(1);
  });
}

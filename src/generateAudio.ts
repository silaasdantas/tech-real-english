import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { Episode, HostName } from "./types/episode";
import { generateSpeech, TTSVoice } from "./services/tts";
import { CURRENT_EPISODE_ID, CURRENT_TOPIC } from "./config";
import { RunContext } from "./runContext";

function getVoiceBySpeaker(speaker: HostName): TTSVoice {
  return speaker === "Lorena" ? "alloy" : "echo";
}

function sanitizeFileName(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function runGenerateAudio(context: RunContext) {
  const inputPath = `content/assets/scripts/${context.episodeId}-normalized.json`;
  const outputDir = `content/assets/audio/${context.episodeId}`;

  mkdirSync(outputDir, { recursive: true });

  const rawContent = readFileSync(inputPath, "utf-8");
  const episode = JSON.parse(rawContent) as Episode;

  const manifest: Array<{
    index: number;
    type: string;
    speaker: HostName;
    text: string;
    filePath: string;
  }> = [];

  for (let i = 0; i < episode.segments.length; i++) {
    const segment = episode.segments[i];
    const index = String(i + 1).padStart(3, "0");
    const voice = getVoiceBySpeaker(segment.speaker);

    const shortTextSlug =
      sanitizeFileName(segment.text).slice(0, 40) || "segment";
    const fileName = `${index}-${segment.speaker.toLowerCase()}-${segment.type}-${shortTextSlug}.mp3`;
    const outputFilePath = join(outputDir, fileName);

    console.log(
      `Generating audio ${index}/${episode.segments.length} -> ${fileName}`,
    );

    await generateSpeech({
      text: segment.text,
      voice,
      outputFilePath,
    });

    manifest.push({
      index: i + 1,
      type: segment.type,
      speaker: segment.speaker,
      text: segment.text,
      filePath: outputFilePath.replace(/\\/g, "/"),
    });
  }

  writeFileSync(
    join(outputDir, "manifest.json"),
    JSON.stringify(manifest, null, 2),
    "utf-8",
  );

  console.log(`Audio generation completed successfully: ${context.episodeId}`);
}

async function main() {
  await runGenerateAudio({
    episodeId: CURRENT_EPISODE_ID,
    topic: CURRENT_TOPIC,
  });
}

if (require.main === module) {
  main().catch((error) => {
    console.error("Failed to generate audio:", error);
    process.exit(1);
  });
}

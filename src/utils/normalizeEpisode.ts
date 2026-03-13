import { Episode, HostName, Segment } from "../types/episode";

function isHostName(value: string): value is HostName {
  return value === "Lorena" || value === "Yan";
}

function splitDialogueText(text: string): Segment[] {
  const lines = text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const segments: Segment[] = [];

  for (const line of lines) {
    const match = line.match(/^(Lorena|Yan):\s*(.+)$/);

    if (!match) {
      continue;
    }

    const [, speaker, spokenText] = match;

    if (!isHostName(speaker)) {
      continue;
    }

    segments.push({
      type: "dialogue",
      speaker,
      text: spokenText.trim(),
    });
  }

  return segments;
}

export function normalizeEpisodeForTTS(episode: Episode): Episode {
  const normalizedSegments: Segment[] = [];

  for (const segment of episode.segments) {
    if (segment.type === "dialogue") {
      const splitSegments = splitDialogueText(segment.text);

      if (splitSegments.length > 0) {
        normalizedSegments.push(...splitSegments);
      } else {
        normalizedSegments.push(segment);
      }

      continue;
    }

    normalizedSegments.push(segment);
  }

  return {
    ...episode,
    segments: normalizedSegments,
  };
}
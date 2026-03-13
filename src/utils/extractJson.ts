export function extractJsonObject(rawText: string): string {
  const firstBrace = rawText.indexOf("{");
  const lastBrace = rawText.lastIndexOf("}");

  if (firstBrace === -1 || lastBrace === -1 || lastBrace <= firstBrace) {
    throw new Error("Could not find a valid JSON object in model output.");
  }

  return rawText.slice(firstBrace, lastBrace + 1);
}

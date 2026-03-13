function getArg(name: string, defaultValue: string): string {
  const prefix = `--${name}=`;
  const arg = process.argv.find((arg) => arg.startsWith(prefix));

  if (!arg) {
    return defaultValue;
  }

  return arg.replace(prefix, "");
}

export const CURRENT_EPISODE_ID = getArg("id", "episode-001");

export const CURRENT_TOPIC = getArg(
  "topic",
  "Production incident after a deploy",
);

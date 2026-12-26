/**
 * Safety guard for scripts that delete or overwrite Sanity content.
 *
 * A script only continues when BOTH are given:
 *   1. the environment variable CONFIRM_DESTRUCTIVE=yes
 *   2. an explicit --dataset=<name> argument (there is no default)
 *
 * Example: CONFIRM_DESTRUCTIVE=yes npm run cleanup -- --dataset=staging
 */
export function checkDestructive(
  argv: string[],
  env: Record<string, string | undefined>
): { dataset?: string; problems: string[] } {
  const problems: string[] = [];
  const dataset = argv
    .find((arg) => arg.startsWith("--dataset="))
    ?.slice("--dataset=".length)
    .trim();

  if (!dataset) problems.push("--dataset=<name> was not given");
  if (env.CONFIRM_DESTRUCTIVE !== "yes") problems.push("CONFIRM_DESTRUCTIVE=yes is not set");

  return { dataset: dataset || undefined, problems };
}

/** Prints what the script would do, then exits unless it was explicitly confirmed. */
export function requireConfirmation(scriptName: string, effects: string[]): string {
  const { dataset, problems } = checkDestructive(process.argv.slice(2), process.env);

  console.log(`"${scriptName}" would do this to dataset "${dataset ?? "(not specified)"}":`);
  effects.forEach((effect) => console.log(`  - ${effect}`));

  if (problems.length > 0 || !dataset) {
    console.error(`\nRefusing to run: ${problems.join("; ")}.`);
    console.error(
      `To run it on purpose: CONFIRM_DESTRUCTIVE=yes npm run ${scriptName} -- --dataset=<name>`
    );
    process.exit(1);
  }

  return dataset;
}

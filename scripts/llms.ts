import { writeFile } from "node:fs/promises";
import { projects } from "../lib/projects";
import { readPosts } from "../lib/blog";
import { buildLlmsTxt } from "../lib/profile";

// Writes public/llms.txt (https://llmstxt.org): a Markdown index of the site for AI assistants.
async function main() {
  await writeFile("public/llms.txt", buildLlmsTxt(projects, await readPosts()));
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

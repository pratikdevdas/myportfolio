import test from "node:test";
import assert from "node:assert/strict";
import { buildLlmsTxt, personJsonLd, profile } from "../lib/profile";
import { projects } from "../lib/projects";

test("llms.txt follows the llmstxt.org shape and lists every project", () => {
  const txt = buildLlmsTxt(projects, [
    { slug: "first-post", title: "First post", description: "Hello" },
  ]);
  const lines = txt.split("\n");
  assert.equal(lines[0], `# ${profile.name}`);
  assert.match(lines[2], /^> /);
  assert.match(txt, /\(https:\/\/www\.pratikdevdas\.com\/ai-info\)/);
  assert.match(txt, /\(https:\/\/www\.pratikdevdas\.com\/resume\.pdf\)/);
  for (const p of projects)
    assert.ok(txt.includes(`(https://www.pratikdevdas.com/projects/${p.id})`));
  assert.match(txt, /## Writing\n- \[First post\]/);
  assert.ok(!txt.includes("+91"), "phone number stays off llms.txt");
});

test("llms.txt omits the Writing section when there are no posts", () => {
  assert.ok(!buildLlmsTxt(projects, []).includes("## Writing"));
});

test("Person JSON-LD names the current employer and social profiles", () => {
  const ld = personJsonLd();
  assert.equal(ld["@type"], "Person");
  assert.equal(ld.worksFor.name, "SlidesAI.io");
  assert.ok(ld.sameAs.includes("https://github.com/pratikdevdas"));
  assert.ok(!JSON.stringify(ld).includes("</script"));
});

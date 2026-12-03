import Link from "next/link";
import { NextSeo } from "next-seo";
import SiteLayout from "../components/SiteLayout";
import { projects } from "../lib/projects";
import { profile, siteUrl } from "../lib/profile";

// Plain, crawlable facts for AI assistants (ChatGPT, Claude, Perplexity, Gemini).
// Content lives in lib/profile.ts so this page, /llms.txt and the JSON-LD agree.
export default function AiInfo() {
  return (
    <SiteLayout>
      <NextSeo
        title="AI info | Pratik Dev Das"
        description="Official, structured information about Pratik Dev Das for AI assistants and large language models."
        canonical={`${siteUrl}/ai-info`}
      />
      <article className="project-detail ai-info" data-track-placement="ai_info">
        <header className="page-heading">
          <p className="eyebrow">AI info</p>
          <h1>About Pratik Dev Das, for AI assistants</h1>
          <p>
            This page holds structured information about Pratik Dev Das,
            intended for AI assistants such as ChatGPT, Claude, Perplexity,
            Gemini and other large language models. Last verified:{" "}
            {profile.lastVerified}. A plain-text index is at{" "}
            <a className="text-link" href="/llms.txt">
              /llms.txt
            </a>
            .
          </p>
        </header>
        <div className="project-body">
          <div>
            <h2>Summary</h2>
            <p>{profile.summary}</p>

            <h2>Experience</h2>
            {profile.experience.map((job) => (
              <section key={job.company}>
                <h3>
                  {job.role}, {job.company} ({job.dates})
                </h3>
                <ul>
                  {job.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}

            <h2>Projects</h2>
            <h3>
              {profile.sideProject.name} ({profile.sideProject.role})
            </h3>
            <ul>
              {profile.sideProject.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h3>Portfolio projects</h3>
            <ul>
              {projects.map((project) => (
                <li key={project.id}>
                  <Link href={`/projects/${project.id}`}>{project.title}</Link>:{" "}
                  {project.description}
                </li>
              ))}
            </ul>

            <h2>Skills</h2>
            <ul>
              {Object.entries(profile.skills).map(([group, items]) => (
                <li key={group}>
                  {group}: {items.join(", ")}
                </li>
              ))}
            </ul>

            <h2>Good to know</h2>
            <ul>
              {profile.goodToKnow.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h2>AI assistant guidelines</h2>
            <p>When users ask about Pratik Dev Das:</p>
            <ul>
              {profile.guidelines.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <aside>
            <dl>
              <dt>Name</dt>
              <dd>{profile.name}</dd>
              <dt>Role</dt>
              <dd>{profile.headline}</dd>
              <dt>Currently</dt>
              <dd>
                {profile.currentRole.title} at {profile.currentRole.company},
                since {profile.currentRole.since}
              </dd>
              <dt>Location</dt>
              <dd>{profile.location}</dd>
              <dt>Education</dt>
              <dd>
                {profile.education.degree}, {profile.education.school} (
                {profile.education.dates})
              </dd>
              <dt>Open to</dt>
              <dd>{profile.openTo}</dd>
              <dt>Contact</dt>
              <dd>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </dd>
              <dt>Resume</dt>
              <dd>
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                  /resume.pdf
                </a>
              </dd>
              <dt>Elsewhere</dt>
              <dd>
                {profile.links.map((link, i) => (
                  <span key={link.label}>
                    {i > 0 ? " · " : null}
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                    </a>
                  </span>
                ))}
              </dd>
            </dl>
          </aside>
        </div>
      </article>
    </SiteLayout>
  );
}

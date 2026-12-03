import { createFileRoute } from "@tanstack/react-router";
import type { SyntheticEvent } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Amal Alsayeri | بروفايلي" },
      { name: "description", content: "الملف الشخصي ومشاريع Amal Alsayeri." },
      { property: "og:title", content: "Amal Alsayeri | بروفايلي" },
      { property: "og:description", content: "الملف الشخصي ومشاريع Amal Alsayeri." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// Qiyaf's technology labels, as supplied by the user's own screenshot: the
// document's own entries merged with the languages, data, maps, AI and tooling
// names it lists.
const QIYAF_TOOLS = [
  "Lovable",
  "PHP 8.3",
  "Laravel 13",
  "API",
  "PWA",
  "Inertia",
  "React 19",
  "TypeScript",
  "Tailwind CSS 4",
  "CSS",
  "SQLite",
  "SQL",
  "JSON",
  "GeoJSON",
  "MapLibre",
  "Lucide",
  "OpenAI",
  "ElevenLabs",
  "Vite",
  "Pest",
  "PHPStan",
  "Pint",
  "GitHub Actions",
];

// Qiyaf's technology domains: shown as badges inside the project detail, not on
// the card face.
const QIYAF_DOMAINS = ["أمن سيبراني", "حوسبة سحابية", "ذكاء اصطناعي"];

function showQiyafDomains(profile: Document): void {
  // The uploaded document rebuilds the detail sheet on every project open, so
  // the badges are re-added from the host whenever that content changes.
  const sheet = profile.querySelector("#sb");
  if (sheet === null) {
    return;
  }
  const addBadges = (): void => {
    if (sheet.querySelector(".qiyaf-domains") !== null) {
      return;
    }
    if (sheet.querySelector("h3")?.textContent !== "Qiyaf") {
      return;
    }
    const body = sheet.querySelector(".fbody") ?? sheet;
    const section = profile.createElement("div");
    section.className = "lay l2 qiyaf-domains";
    const heading = profile.createElement("h4");
    heading.textContent = "المجالات التقنية";
    const badges = profile.createElement("div");
    badges.className = "tags";
    for (const domain of QIYAF_DOMAINS) {
      const badge = profile.createElement("span");
      badge.dir = "rtl";
      badge.textContent = domain;
      badges.append(badge);
    }
    section.append(heading, badges);
    body.append(section);
  };
  const observer = new MutationObserver(addBadges);
  observer.observe(sheet, { childList: true, subtree: true });
  addBadges();
}

function stabilizeProfileViewport(event: SyntheticEvent<HTMLIFrameElement>): void {
  const profile = event.currentTarget.contentDocument;
  if (profile === null) {
    return;
  }
  const style = profile.createElement("style");
  // Lock sideways movement at the document edge only; body already clips, and
  // inner galleries keep their own horizontal scrolling.
  style.textContent =
    "html { overflow-x: hidden; max-width: 100%; } html, body { overscroll-behavior: none; }" +
    ".card .project-tools { display: flex; flex-wrap: wrap; gap: 4px 12px; margin-top: 10px; font: 700 12px/1.7 'Space Mono', monospace; direction: ltr; justify-content: flex-end; color: var(--t); }";
  profile.head.append(style);
  showProjectTools(profile);
  showQiyafDomains(profile);
}

function showProjectTools(profile: Document): void {
  // Read the uploaded document's own project data, without evaluating scripts
  // or changing the original file. Project-folder copies retain these labels.
  const source = Array.from(profile.scripts, (script) => script.textContent).join("\n");
  const projects = new Map<string, Array<string>>();
  for (const match of source.matchAll(/\{f:'([^']+)',tools:\[([^\]]*)\]/gu)) {
    const name = match[1];
    const tools = match[2];
    if (name === undefined || tools === undefined) {
      continue;
    }
    projects.set(
      name,
      Array.from(tools.matchAll(/'([^']+)'/gu), (tool) => tool[1] ?? ""),
    );
  }
  for (const card of profile.querySelectorAll("#stack .card")) {
    const name = card.querySelector(".ct")?.textContent ?? "";
    const tools = name === "Qiyaf" ? QIYAF_TOOLS : projects.get(name);
    if (tools === undefined || tools.length === 0) {
      continue;
    }
    const labels = profile.createElement("span");
    labels.className = "project-tools";
    for (const tool of tools) {
      const label = profile.createElement("span");
      label.textContent = tool;
      labels.append(label);
    }
    card.querySelector(".cm")?.after(labels);
  }
}

function Index() {
  return (
    <iframe
      className="profile-host"
      src="/Amal-Alsayeri-profile.html"
      title="Amal Alsayeri — بروفايلي"
      onLoad={stabilizeProfileViewport}
    />
  );
}

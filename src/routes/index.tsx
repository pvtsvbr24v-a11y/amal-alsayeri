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

// Qiyaf's technology labels for its project detail, as supplied by the user's own screenshot: the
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
    showQiyafTools(profile, sheet);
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

function showQiyafTools(profile: Document, sheet: Element): void {
  // The document's own tools section lists only part of Qiyaf's stack; fill it
  // with the user-supplied list.
  for (const heading of sheet.querySelectorAll("h4")) {
    if (heading.textContent !== "الأدوات البرمجية") {
      continue;
    }
    const tags = heading.parentElement?.querySelector(".tags");
    if (tags === null || tags === undefined) {
      continue;
    }
    tags.replaceChildren(
      ...QIYAF_TOOLS.map((tool) => {
        const tag = profile.createElement("span");
        tag.textContent = tool;
        return tag;
      }),
    );
  }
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
    "html { overflow-x: hidden; max-width: 100%; } html, body { overscroll-behavior: none; } .card .ct { box-sizing: border-box; width: calc(100% - 64px); padding-inline: 0; margin-left: 64px; margin-right: 0; unicode-bidi: isolate; overflow-wrap: anywhere; }";
  profile.head.append(style);
  showQiyafDomains(profile);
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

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
  // The original hearts have a three-line clamp. Keep their shape, but let
  // every visitor open the complete message (including the author's name).
  const pinBoard = profile.getElementById("pins");
  if (pinBoard && !profile.getElementById("full-pin-message")) {
    const pinStyles = profile.createElement("style");
    pinStyles.textContent = `
      .pn2.hr { cursor: pointer; width: 144px !important; height: 132px !important; padding: 28px 23px 25px !important; font-size: 11px !important; }
      .pn2.hr::before { clip-path: polygon(50% 96%, 12% 64%, 3% 48%, 0% 32%, 4% 17%, 14% 6%, 27% 2%, 40% 6%, 50% 18%, 60% 6%, 73% 2%, 86% 6%, 96% 17%, 100% 32%, 97% 48%, 88% 64%); clip-path: path("M72 127 C34 98 0 76 0 41 C0 17 19 0 41 0 C56 0 66 9 72 19 C78 9 88 0 103 0 C125 0 144 17 144 41 C144 76 110 98 72 127 Z"); }
      .pn2.hr p { -webkit-line-clamp: 4; line-height: 1.3; }
      .pn2.hr small { font-size: 9px; }
      .pn2.hr:focus-visible { outline: 2px solid #e8d3f2; outline-offset: 3px; }
      #full-pin-message { box-sizing: border-box; width: min(88vw, 440px); max-height: 80dvh; overflow: auto; padding: 24px; border-radius: 22px; border: 2px solid #bf93d2; background: #e8d3f2; color: #1a0d2e; font: 16px/1.8 Cairo, sans-serif; }
      #full-pin-message::backdrop { background: #110920b8; }
      #full-pin-message p { white-space: pre-wrap; overflow-wrap: anywhere; unicode-bidi: plaintext; }
      #full-pin-message small { display: block; overflow-wrap: anywhere; unicode-bidi: plaintext; }
      #full-pin-message button { display: block; margin: 18px auto 0; padding: 8px 24px; border: 0; border-radius: 12px; background: #3a2160; color: #fff; font: inherit; cursor: pointer; }
    `;
    profile.head.append(pinStyles);
    const dialog = profile.createElement("dialog");
    dialog.id = "full-pin-message";
    dialog.setAttribute("aria-label", "الرسالة كاملة");
    const message = profile.createElement("p");
    message.dir = "auto";
    const author = profile.createElement("small");
    author.dir = "auto";
    const close = profile.createElement("button");
    close.type = "button";
    close.textContent = "إغلاق";
    close.onclick = () => dialog.close();
    dialog.append(message, author, close);
    profile.body.append(dialog);
    const prepare = () => {
      pinBoard.querySelectorAll<HTMLElement>(".pn2.hr").forEach((heart) => {
        heart.tabIndex = 0;
        heart.setAttribute("role", "button");
        heart.setAttribute("aria-label", "قراءة الرسالة كاملة");
      });
    };
    const openMessage = (heart: Element) => {
      message.textContent = heart.querySelector("p")?.textContent ?? "";
      author.textContent = heart.querySelector("small")?.textContent ?? "";
      if (!dialog.open) dialog.showModal();
    };
    pinBoard.addEventListener("click", (e) => {
      const heart = (e.target as Element | null)?.closest(".pn2.hr");
      if (heart) openMessage(heart);
    });
    pinBoard.addEventListener("keydown", (e) => {
      const heart = (e.target as Element | null)?.closest(".pn2.hr");
      if (heart && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        openMessage(heart);
      }
    });
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) {
        const r = dialog.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
      }
    });
    new MutationObserver(prepare).observe(pinBoard, { childList: true });
    prepare();
  }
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

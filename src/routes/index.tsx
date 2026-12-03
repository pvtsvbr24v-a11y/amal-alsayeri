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

function stabilizeProfileViewport(event: SyntheticEvent<HTMLIFrameElement>): void {
  const profile = event.currentTarget.contentDocument;
  if (profile === null) {
    return;
  }
  const style = profile.createElement("style");
  // Lock sideways movement at the document edge only; body already clips, and
  // inner galleries keep their own horizontal scrolling.
  style.textContent =
    "html { overflow-x: hidden; max-width: 100%; } html, body { overscroll-behavior: none; }";
  profile.head.append(style);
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

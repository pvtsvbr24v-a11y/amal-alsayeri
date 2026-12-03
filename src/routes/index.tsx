import { createFileRoute } from "@tanstack/react-router";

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

function Index() {
  return (
    <iframe
      className="profile-host"
      src="/Amal-Alsayeri-profile.html"
      title="Amal Alsayeri — بروفايلي"
    />
  );
}

import Skills from "@/components/Skills";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Skills & Tech Stack",
  description:
    "Priyanshu Chavda's tech stack: Flutter and Dart for mobile, Django REST Framework and PostgreSQL for APIs, React for web, and AWS for deployment.",
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <>
      <Skills page />
    </>
  );
}

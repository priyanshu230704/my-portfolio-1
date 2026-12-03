import About from "@/components/About";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Priyanshu Chavda is a software engineer from Ahmedabad, India, with 2.5+ years building Flutter apps, Django APIs and React products for startups and clients.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <About />
    </>
  );
}

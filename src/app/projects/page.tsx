import FeaturedProjects from "@/components/FeaturedProjects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Projects — Flutter, Django & React Apps",
  description:
    "Apps built by Priyanshu Chavda: 16Arena (40K+ downloads), 16Score, DiscountBuddy and 16Arena Shop, live on Google Play and the App Store, plus open-source work.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <FeaturedProjects />
    </>
  );
}

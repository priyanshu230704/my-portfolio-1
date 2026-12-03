import Resume from "@/components/Resume";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Resume",
  description:
    "Resume of Priyanshu Chavda, software engineer (Flutter, Django, React) with 2.5+ years at 16Arena Labs and Bluexkye Softwares. View online or download the PDF.",
  path: "/resume",
});

export default function ResumePage() {
  return (
    <>
      <Resume />
      {/*
        The PDF is drawn in the browser, so crawlers see no text on this page.
        This is the same content as the PDF, as plain HTML, for search engines
        and screen readers. Keep it in step with public/resume.pdf.
      */}
      <div className="sr-only">
        <h2>Priyanshu Chavda — Software Engineer, Mobile &amp; Full Stack</h2>
        <p>
          Software engineer with 2.5+ years building production mobile and web applications:
          Flutter apps, React frontends, Django REST backends and AWS deployment. Real-time
          features, authentication, payment integration and AI-powered functionality. Currently
          building tournament and esports platforms at 16Arena Labs.
        </p>
        <h3>Experience</h3>
        <ul>
          <li>
            Full Stack Developer, 16Arena Labs Pvt Ltd, Ahmedabad (Aug 2025 – present): 16Arena
            (40K+ downloads), 16TMS tournament management, 16Arena Shop with Razorpay checkout,
            and continued development of 16Score after its acquisition.
          </li>
          <li>
            Full Stack Developer, Bluexkye Softwares, Ahmedabad (Feb 2025 – Aug 2025): React,
            Django, MySQL and PostgreSQL web apps; Flutter features for 16Score live scores.
          </li>
        </ul>
        <h3>Skills</h3>
        <p>
          Python, Dart, JavaScript, PHP · Flutter, React, HTML, CSS · Django, Django REST
          Framework, Laravel · MySQL, PostgreSQL, SQLite · OpenAI API · AWS (EC2, S3) · Google
          Play and App Store deployment · Git, GitHub, Postman.
        </p>
        <h3>Projects</h3>
        <p>
          DiscountBuddy (client), Face Authentication System, ChitChat (Django Channels),
          SmartCart AI.
        </p>
        <h3>Education</h3>
        <p>
          B.Tech in IT Engineering, Silver Oak University, Ahmedabad (2023 – 2026). Diploma in
          Electrical Engineering, Government Polytechnic, Ahmedabad (2019 – 2022).
        </p>
      </div>
    </>
  );
}

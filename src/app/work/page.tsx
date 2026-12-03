import WorkExperience from '@/components/WorkExperience';
import styles from './work.module.css';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: "Work Experience",
  description:
    "Priyanshu Chavda's experience: full stack developer at 16Arena Labs shipping Flutter apps, Django APIs, Razorpay checkouts and esports platforms 16Arena and 16Score.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <div className={styles.page}>
      <WorkExperience variant="full" />
    </div>
  );
}
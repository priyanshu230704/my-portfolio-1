import Link from 'next/link';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.left}>
          <p>&copy; {new Date().getFullYear()} Priyanshu Chavda. All rights reserved.</p>
        </div>
        <div className={styles.right}>
          <ul className={styles.links}>
            <li><Link href="/work">Work</Link></li>
            <li><Link href="/projects">Projects</Link></li>
            <li><Link href="/#skills">Skills</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/resume">Resume</Link></li>
            <li><Link href="/#faq">FAQ</Link></li>
            <li><Link href="/#contact">Hire Me</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { Mail } from 'lucide-react';
import { FaLinkedin, FaGithub } from "react-icons/fa";
import styles from './Contact.module.css';
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/lib/contact';

const Contact = () => {
  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <h2 className={styles.title}>Have a project? Let&apos;s talk.</h2>
        <p className={styles.subtext}>
          I&apos;m available for freelance, remote, and full-time opportunities. 
          Feel free to reach out via any of the channels below.
        </p>
        
        <div className={styles.links}>
          <a href={`mailto:${CONTACT_EMAIL}`} className={styles.link}>
            <Mail size={24} />
            <span>Email Me</span>
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={styles.link}>
            <FaLinkedin size={24} />
            <span>LinkedIn</span>
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={styles.link}>
            <FaGithub size={24} />
            <span>GitHub</span>
          </a>
        </div>

        <div className={styles.cta}>
          <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-primary">Start a Conversation</a>
        </div>
      </div>
    </section>
  );
};

export default Contact;

"use client";

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { animate, motion, useInView } from 'framer-motion';
import { ArrowRight, CircleCheck } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import TechMarquee from './TechMarquee';
import { CONTACT_EMAIL, WHATSAPP_URL } from '@/lib/contact';
import styles from './Hero.module.css';

const stats = [
  { value: 2.5, suffix: '+', label: 'Years building mobile apps' },
  { value: 10, suffix: '+', label: 'Projects shipped' },
  { value: 5, suffix: '+', label: 'Mobile apps built' },
  { value: 138, suffix: '', label: 'E2E tests written' },
];

// Proof points under the CTAs — each one is backed by something on the site.
const proofPoints = [
  'Full-stack & any tech scope',
  '16Arena: 40K+ downloads',
  'Remote · async-friendly',
];

// Hiring card rows. Keep these honest: they read as commitments.
const hireDetails: { label: string; value: string; tone?: 'stack' | 'good' }[] = [
  { label: 'Service scope', value: 'Mobile, Web, APIs & Cloud' },
  { label: 'Engagement', value: 'Full-time or 20–40 hrs/wk contract' },
  { label: 'Timezone', value: 'IST · async, flexible overlap' },
  { label: 'Tech capabilities', value: 'Flutter, Django, React, AWS', tone: 'stack' },
  { label: 'Response time', value: 'Within 12 hours', tone: 'good' },
];

const CountUp = ({ to, suffix }: { to: number; suffix: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  const finalDisplay =
    to % 1 !== 0 ? `${to.toFixed(1)}${suffix}` : `${Math.round(to)}${suffix}`;

  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        const display = to % 1 !== 0 ? v.toFixed(1) : String(Math.round(v));
        node.textContent = `${display}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, to, suffix]);

  useEffect(() => {
    if (!ref.current || inView) return;
    const node = ref.current;
    const t = window.setTimeout(() => {
      if (node.textContent?.startsWith("0")) {
        node.textContent = finalDisplay;
      }
    }, 2500);
    return () => window.clearTimeout(t);
  }, [inView, finalDisplay]);

  const initial = to % 1 !== 0 ? `0.0${suffix}` : `0${suffix}`;
  return (
    <span ref={ref} suppressHydrationWarning>
      {initial}
    </span>
  );
};

const Hero = () => {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.left}>
          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={styles.availability}
          >
            <span className={styles.availabilityDot} aria-hidden />
            Available for full-time &amp; contract roles
          </motion.p>
          <motion.h1
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={styles.title}
          >
            Software Engineer
            {/* Comma is for screen readers; visually the accent sits on its own line. */}
            <span className={styles.srOnly}>,</span>{' '}
            <span className={styles.accent}>Mobile &amp; Web</span>
          </motion.h1>
          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={styles.tagline}
          >
            End-to-end delivery — Flutter app, Django API, React admin panel and AWS
          </motion.p>
          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={styles.subtext}
          >
            2.5+ years with startups and product teams, building esports platforms, e-commerce
            checkouts and live-deal apps that real users depend on — and staying on after launch
            to keep them fast and stable.
          </motion.p>
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className={styles.ctas}
          >
            <Link href="/projects" className={`btn btn-primary ${styles.ctaPrimary}`}>
              View Projects
              <ArrowRight size={18} aria-hidden />
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn ${styles.ctaWhatsapp}`}
            >
              <FaWhatsapp size={18} aria-hidden />
              WhatsApp Chat
            </a>
            <Link href="/resume" className={styles.ctaText}>
              Resume
            </Link>
          </motion.div>
          <motion.ul
            initial={false}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className={styles.proof}
          >
            {proofPoints.map((point) => (
              <li key={point}>
                <CircleCheck size={16} className={styles.proofIcon} aria-hidden />
                {point}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.aside
          initial={false}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className={styles.right}
          aria-label="Hiring details"
        >
          <div className={styles.hireCard}>
            <div className={styles.hireHead}>
              <span className={styles.avatar} aria-hidden>
                PC
              </span>
              <span className={styles.hireWho}>
                <span className={styles.hireName}>Priyanshu Chavda</span>
                <span className={styles.hireRole}>Based in India</span>
              </span>
              <span className={styles.hireStatus}>
                <span className={styles.hireStatusDot} aria-hidden />
                Available
              </span>
            </div>

            <dl className={styles.hireRows}>
              {hireDetails.map((row) => (
                <div key={row.label} className={styles.hireRow}>
                  <dt>{row.label}</dt>
                  <dd
                    className={
                      row.tone === 'stack'
                        ? styles.toneStack
                        : row.tone === 'good'
                          ? styles.toneGood
                          : undefined
                    }
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className={styles.hireActions}>
              <Link href="/#contact" className={styles.hireBtnPrimary}>
                Hire Me
              </Link>
              <a href={`mailto:${CONTACT_EMAIL}`} className={styles.hireBtnSecondary}>
                Email Direct
              </a>
            </div>
          </div>
          <div className={styles.glow} aria-hidden />
        </motion.aside>
      </section>

      <div className={styles.statsWrap}>
        <div className={styles.stats}>
          {stats.map((s) => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statStripValue}>
                <CountUp to={s.value} suffix={s.suffix} />
              </span>
              <span className={styles.statStripLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.stackSection}>
        <TechMarquee />
      </div>
    </>
  );
};

export default Hero;

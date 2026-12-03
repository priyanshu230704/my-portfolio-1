'use client';

import { useEffect, useRef } from 'react';
import { ArrowUpRight, Check, Images, X } from 'lucide-react';
import { ProjectStoreLinks } from './store/ProjectStoreLinks';
import extStyles from './store/StoreHoverCard.module.css';
import styles from './ProjectDetails.module.css';

type ProjectDetailsProps = {
  open: boolean;
  onClose: () => void;
  name: string;
  metric?: string;
  description: string;
  features?: string[];
  tags: string[];
  playUrl?: string;
  appleUrl?: string;
  webUrl?: string;
  githubLink?: string;
  hasScreenshots: boolean;
  onOpenScreenshots: () => void;
};

/**
 * Everything the card leaves out: full description, every bullet, every tag, all links.
 * Native <dialog> gives focus trapping, Esc-to-close and a top-layer backdrop.
 */
export function ProjectDetails({
  open,
  onClose,
  name,
  metric,
  description,
  features,
  tags,
  playUrl,
  appleUrl,
  webUrl,
  githubLink,
  hasScreenshots,
  onOpenScreenshots,
}: ProjectDetailsProps) {
  const ref = useRef<HTMLDialogElement>(null);

  // Sync the `open` prop to the native dialog, and lock page scroll while it's up.
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = 'hidden';
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Never leave the page scroll-locked if the card unmounts mid-dialog.
  useEffect(() => () => {
    document.body.style.overflow = '';
  }, []);

  const titleId = `project-${name.replace(/\W+/g, '-').toLowerCase()}`;

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby={titleId}
      onClose={() => {
        document.body.style.overflow = '';
        onClose();
      }}
      // Click on the backdrop (the dialog element itself, outside the panel) closes it.
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.panel}>
        <header className={styles.head}>
          <div className={styles.headText}>
            <h3 id={titleId} className={styles.title}>
              {name}
            </h3>
            {metric && <span className={styles.metric}>{metric}</span>}
          </div>
          <button type="button" className={styles.close} onClick={onClose} aria-label="Close details">
            <X size={18} />
          </button>
        </header>

        <div className={styles.body}>
          <p className={styles.description}>{description}</p>

          {features && features.length > 0 && (
            <div className={styles.section}>
              <h4 className={styles.sectionTitle}>What I built</h4>
              <ul className={styles.features}>
                {features.map((feature) => (
                  <li key={feature}>
                    <Check size={15} className={styles.featureIcon} aria-hidden />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Tech</h4>
            <div className={styles.tags}>
              {tags.map((tag) => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {(hasScreenshots || webUrl || githubLink || playUrl || appleUrl) && (
          <footer className={styles.foot}>
            <div className={styles.footLinks}>
              {hasScreenshots && (
                <button type="button" className={styles.screensBtn} onClick={onOpenScreenshots}>
                  <Images size={16} aria-hidden />
                  Screenshots
                </button>
              )}
              {webUrl && (
                <a href={webUrl} target="_blank" rel="noopener noreferrer" className={extStyles.ext}>
                  live demo
                  <ArrowUpRight className={extStyles.extIcon} aria-hidden />
                </a>
              )}
              {githubLink && (
                <a href={githubLink} target="_blank" rel="noopener noreferrer" className={extStyles.ext}>
                  github
                  <ArrowUpRight className={extStyles.extIcon} aria-hidden />
                </a>
              )}
            </div>
            {(playUrl || appleUrl) && (
              <ProjectStoreLinks appName={name} playStore={playUrl} appStore={appleUrl} />
            )}
          </footer>
        )}
      </div>
    </dialog>
  );
}

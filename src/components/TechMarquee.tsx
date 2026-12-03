import type { CSSProperties } from 'react';
import type { IconType } from 'react-icons';
import {
  SiAndroid,
  SiDart,
  SiDjango,
  SiFirebase,
  SiFlutter,
  SiKotlin,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import styles from './TechMarquee.module.css';

type Tech = {
  name: string;
  Icon: IconType;
  /** Brand colour on the light theme. */
  light: string;
  /** Brand colour on the dark theme — only where the light one is too dark/pale to read. */
  dark?: string;
};

const tech: Tech[] = [
  { name: 'Flutter', Icon: SiFlutter, light: '#027DFD', dark: '#54C5F8' },
  { name: 'Dart', Icon: SiDart, light: '#0175C2', dark: '#40C4FF' },
  { name: 'Django', Icon: SiDjango, light: '#0C4B33', dark: '#44B78B' },
  { name: 'Python', Icon: SiPython, light: '#3776AB', dark: '#FFD43B' },
  { name: 'React', Icon: SiReact, light: '#087EA4', dark: '#61DAFB' },
  { name: 'Next.js', Icon: SiNextdotjs, light: '#000000', dark: '#FFFFFF' },
  { name: 'TypeScript', Icon: SiTypescript, light: '#3178C6', dark: '#4A90E2' },
  { name: 'Node.js', Icon: SiNodedotjs, light: '#5FA04E', dark: '#6CC24A' },
  { name: 'PostgreSQL', Icon: SiPostgresql, light: '#336791', dark: '#6B9BD1' },
  { name: 'MySQL', Icon: SiMysql, light: '#00758F', dark: '#4DB6D0' },
  { name: 'Prisma', Icon: SiPrisma, light: '#2D3748', dark: '#A3B3FF' },
  { name: 'Firebase', Icon: SiFirebase, light: '#F57C00', dark: '#FFCA28' },
  { name: 'AWS', Icon: FaAws, light: '#FF9900' },
  { name: 'Kotlin', Icon: SiKotlin, light: '#7F52FF', dark: '#A97BFF' },
  { name: 'Android', Icon: SiAndroid, light: '#2BB673', dark: '#3DDC84' },
  { name: 'Tailwind', Icon: SiTailwindcss, light: '#0EA5E9', dark: '#38BDF8' },
];

const TechMarquee = () => (
  <div className={styles.marquee} aria-label="Technologies I work with">
    <div className={styles.track}>
      {[0, 1].map((copy) => (
        <ul key={copy} className={styles.group} aria-hidden={copy === 1}>
          {tech.map(({ name, Icon, light, dark }) => (
            <li
              key={name}
              className={styles.item}
              style={
                {
                  '--brand-light': light,
                  '--brand-dark': dark ?? light,
                } as CSSProperties
              }
            >
              <Icon size={20} className={styles.icon} aria-hidden />
              <span>{name}</span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  </div>
);

export default TechMarquee;

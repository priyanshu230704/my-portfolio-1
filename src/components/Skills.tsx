import styles from './Skills.module.css';

const skillCategories = [
  {
    title: "Frontend Development",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Responsive UI"
    ]
  },
  {
    title: "Mobile Development",
    skills: [
      "Flutter",
      "Dart",
      "Android",
      "iOS",
      "State Management (GetX / Provider)"
    ]
  },
  {
    title: "Backend Development",
    skills: [
      "Python",
      "Django",
      "Django REST Framework",
      "REST APIs"
    ]
  },
  {
    title: "Databases",
    skills: [
      "MySQL",
      "PostgreSQL",
      "SQLite",
      "Firebase Firestore"
    ]
  },
  {
    title: "Cloud & Deployment",
    skills: [
      "AWS",
      "Firebase",
      "Play Store Deployment",
      "App Store Deployment",
      "Push Notifications"
    ]
  },
];

type SkillsProps = {
  /** Extra top spacing when this is the dedicated /skills route */
  page?: boolean;
};

const Skills = ({ page = false }: SkillsProps) => {
  // The dedicated /skills route needs its own h1; on the home page it's a section h2.
  const Heading = page ? 'h1' : 'h2';
  return (
    <section id="skills" className={`${styles.skills} ${page ? styles.page : ''}`}>
      <div className={styles.header}>
        <p className={styles.subtitle}>Technologies I use to ship apps</p>
        <Heading className={styles.sectionTitle}>Skills</Heading>
      </div>
      
      <div className={styles.skillsGrid}>
        {skillCategories.map((category, index) => (
          <div key={index} className={styles.skillColumn}>
            <h3 className={styles.categoryTitle}>{category.title}</h3>
            <ul className={styles.skillList}>
              {category.skills.map((skill, sIndex) => (
                <li key={sIndex} className={styles.skillItem}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;

import styles from "./Layout.module.css";
import ThemeSwitch from "../ThemeSwitch";

const HeaderLayout = () => {
  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        <div className={styles.branding}>
          <h1 className={styles.logo}>🎓 Learning Platform</h1>
          <p className={styles.tagline}>Track your learning journey</p>
        </div>
        <ThemeSwitch />
      </div>
    </header>
  );
};

export default HeaderLayout;

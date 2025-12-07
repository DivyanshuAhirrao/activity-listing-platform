import styles from "./Layout.module.css";

const FooterLayout = () => {
  return (
    <footer className={styles.footer}>
      <p>
        &copy; {new Date().getFullYear()} Learning Platform by Divyanshu Ahirrao. All rights
        reserved.
      </p>
    </footer>
  );
};

export default FooterLayout;

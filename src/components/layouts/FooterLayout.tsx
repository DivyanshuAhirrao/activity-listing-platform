import styles from "./Layout.module.css";

const FooterLayout = () => {
  console.log(Date.now(), " Date.now()");

  return (
    <footer className={styles.footer}>
      <p>
        &copy; {Date.now()} Learning Platform by Divyanshu Ahirrao. All rights
        reserved.
      </p>
    </footer>
  );
};

export default FooterLayout;

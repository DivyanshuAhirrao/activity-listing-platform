import React from "react";
import styles from "./Layout.module.css";
import FooterLayout from "./FooterLayout";
import HeaderLayout from "./HeaderLayout";
import ActivityList from "../activity-components/ActivityList";
import ActivityFilters from "../activity-components/ActivityFilters";

interface LayoutProps {
  children?: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = () => {
  return (
    <div className={styles.layout}>
      <HeaderLayout />
      {/* <ActivityList /> */}
      <ActivityFilters />
      <ActivityList />
      <FooterLayout />
    </div>
  );
};

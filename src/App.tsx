import { useEffect } from "react";
import { Layout } from "./components/layouts/Layout";
import { useAppSelector } from "./redux/hooks";

const App = () => {
  const theme = useAppSelector((state) => state.activities.isLightTheme);
  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      theme ? "light" : "dark"
    );
  }, [theme]);
  return <Layout />;
};

export default App;

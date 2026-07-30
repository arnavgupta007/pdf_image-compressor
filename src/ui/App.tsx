import { useEffect, useMemo, useState } from "react";
import { AppLayout } from "./components";
import { homeRoute } from "./navigation/routes";
import { useAppRouter } from "./navigation/useAppRouter";
import { FeaturePlaceholder } from "./screens/FeaturePlaceholder";
import { Home } from "./screens/Home";
import { TopNav } from "./shell/TopNav";

export function App() {
  const { currentRoute, navigate, path } = useAppRouter();
  const [isDarkMode, setIsDarkMode] = useState(() =>
    window.matchMedia("(prefers-color-scheme: dark)").matches,
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    document.documentElement.classList.toggle("light", !isDarkMode);
  }, [isDarkMode]);

  const page = useMemo(() => {
    if (currentRoute.path === homeRoute.path) {
      return <Home onNavigate={navigate} />;
    }

    return (
      <FeaturePlaceholder
        onNavigateHome={() => navigate(homeRoute.path)}
        route={currentRoute}
      />
    );
  }, [currentRoute, navigate]);

  return (
    <AppLayout
      nav={
        <TopNav
          isDarkMode={isDarkMode}
          onNavigate={navigate}
          onToggleTheme={() => setIsDarkMode((value) => !value)}
        />
      }
    >
      <div className="page-transition" key={path}>
        {page}
      </div>
    </AppLayout>
  );
}

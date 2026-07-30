import { useCallback, useEffect, useMemo, useState } from "react";
import { homeRoute, routes } from "./routes";

function normalizePath(path: string) {
  return routes.some((route) => route.path === path) ? path : homeRoute.path;
}

export function useAppRouter() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const handlePopState = () => {
      setPath(normalizePath(window.location.pathname));
    };

    window.addEventListener("popstate", handlePopState);

    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = useCallback(
    (nextPath: string) => {
      const normalizedPath = normalizePath(nextPath);

      if (normalizedPath === path) {
        return;
      }

      window.history.pushState({}, "", normalizedPath);
      setPath(normalizedPath);
    },
    [path],
  );

  const currentRoute = useMemo(
    () => routes.find((route) => route.path === path) ?? homeRoute,
    [path],
  );

  return {
    currentRoute,
    navigate,
    path,
  };
}


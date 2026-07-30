export type AppRoute = {
  path: string;
  title: string;
  description: string;
};

export const homeRoute: AppRoute = {
  path: "/",
  title: "Home",
  description: "Choose a file task.",
};

export const featureRoutes: AppRoute[] = [
  {
    path: "/compress-images",
    title: "Compress Images",
    description: "Reduce image file size for sharing and storage.",
  },
  {
    path: "/images-to-pdf",
    title: "Images to PDF",
    description: "Prepare selected images for a clean PDF export.",
  },
  {
    path: "/resize-images",
    title: "Resize Images",
    description: "Create image dimensions that fit your output needs.",
  },
  {
    path: "/compress-pdf",
    title: "Compress PDF",
    description: "Optimize PDF documents for lighter delivery.",
  },
];

export const routes = [homeRoute, ...featureRoutes];


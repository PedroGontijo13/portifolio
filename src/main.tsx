import { StrictMode, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";

// Each page owns its CSS and fonts, so only the route being viewed loads them.
const Home = lazy(() => import("./home/Home"));
const Book = lazy(() => import("./book/Book"));

const isBook = /^\/book\/?$/.test(window.location.pathname);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Suspense fallback={null}>{isBook ? <Book /> : <Home />}</Suspense>
  </StrictMode>,
);

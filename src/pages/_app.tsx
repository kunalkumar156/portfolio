import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { MotionConfig } from "framer-motion";
import Nav from "@/components/layout/Nav";
import ScrollProgress from "@/components/layout/ScrollProgress";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <Nav />
      <Component {...pageProps} />
      <div aria-hidden className="grain" />
    </MotionConfig>
  );
}

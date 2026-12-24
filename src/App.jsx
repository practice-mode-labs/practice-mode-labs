import { useEffect } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { BenchmarksSection } from "./components/BenchmarksSection";
import { MethodSection } from "./components/MethodSection";
import { SoftwareSection } from "./components/SoftwareSection";
import { Footer } from "./components/Footer";

export default function App() {
  // The browser follows a link such as /#contact before React has drawn the section, so go there once it exists.
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
      <a className="skip-link" href="#top">
        Skip to content
      </a>
      <Header />
      <main id="top">
        <Hero />
        <BenchmarksSection />
        <MethodSection />
        <SoftwareSection />
      </main>
      <Footer />
    </>
  );
}

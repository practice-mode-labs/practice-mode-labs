import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { BenchmarksSection } from "./components/BenchmarksSection";
import { MethodSection } from "./components/MethodSection";
import { SoftwareSection } from "./components/SoftwareSection";
import { Footer } from "./components/Footer";

export default function App() {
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

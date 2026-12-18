import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import Portfolio from "@/components/Portfolio";
import Qualities from "@/components/Qualities";
import ScrollProgress from "@/components/ScrollProgress";
import VideoSection from "@/components/VideoSection";

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <Header />

      <main id="main">
        <Hero />
        <About />
        <Experience />
        <VideoSection />
        <Portfolio />
        <Qualities />
        <Contact />
      </main>

      <Footer />
      <JsonLd />
    </>
  );
}

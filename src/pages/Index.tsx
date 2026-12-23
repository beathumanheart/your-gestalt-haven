import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Shelf from "@/components/Shelf";
import Topics from "@/components/Topics";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { trackHomepageView } from "@/hooks/useBookingAnalytics";
import PageMeta from "@/components/PageMeta";

const Index = () => {
  const location = useLocation();
  const { language } = useLanguage();

  useEffect(() => {
    trackHomepageView();
  }, []);

  // Handle hash-based scroll after navigation from sub-pages
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      // Small delay to ensure DOM is rendered
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
      // location.key, so choosing the same section twice scrolls there twice.
  }, [location.hash, location.key]);

  return (
    <main className="min-h-screen bg-background pt-[76px]">
      <PageMeta canonicalPath={`/${language}`} />
      <Header />
      <Hero />
      <Topics />
      <Shelf />
      <About />
      <Services />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;

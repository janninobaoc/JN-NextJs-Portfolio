'use client';

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import WelcomeScreen from "./components/WelcomeScreen";
import Background from "./components/Background";
import Home from "./components/Home";
import Experience from "./components/Experience";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Expertise from "./components/Expertise";
import Contact from "./components/Contact";
import Navbar from "./components/NavBar";
import Footer from "./components/Footer";
import ClientOnly from "./components/ClientOnly";

export default function LandingPage() {
  const [showWelcome, setShowWelcome] = useState<boolean | null>(null);

  useEffect(() => {
    const hasCompletedWelcome = sessionStorage.getItem("welcome-complete");

    if (hasCompletedWelcome) {
      setShowWelcome(false);
    } else {
      setShowWelcome(true);
    }
  }, []);

  const handleWelcomeComplete = () => {
    sessionStorage.setItem("welcome-complete", "true");
    setShowWelcome(false);
  };

  return (
    <>
      {/* Welcome Animation */}
      <AnimatePresence mode="wait">
        {showWelcome === true && (
          <WelcomeScreen onLoadingComplete={handleWelcomeComplete} />
        )}
      </AnimatePresence>

      {/* Main Page Sections */}
      {showWelcome === false && (
        <>
          <ClientOnly>
            <Navbar />
            <Background />
            <main>
              <Home />
              <About />
              <Portfolio />
              <Expertise />
              <Contact />
            </main>
            <Footer />
          </ClientOnly>
        </>
      )}
    </>
  );
}

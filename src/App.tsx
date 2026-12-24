
import React, { useEffect, useState } from "react";

import Nav from "./Components/Nav";
import Hero from "./Components/Hero";
import ProjectsSection from "./Components/ProjectsSection";
import ProjectCaseStudy from "./Components/ProjectCaseStudy";
import NarrativeSection from "./Components/NarrativeSection";
import DocumentsSection from "./Components/DocumentsSection";
import Recommendations from "./Components/Recommendations";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import AchievementSystem from "./Components/AchievementSystem";
import Hideout from "./Components/Hideout";

import { projects } from "./projects";
import "./Styles/projects.css";

const App: React.FC = () => {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const update = () => setHash(window.location.hash);

    window.addEventListener("hashchange", update);

    return () =>
      window.removeEventListener("hashchange", update);
  }, []);

  const isCase = hash.startsWith("#/project/");
  const isHideout = hash === "#/hideout";

  const project = isCase
    ? projects.find(p => p.id === hash.slice(10))
    : undefined;

  useEffect(() => {
    if (isHideout) return;

    const frame = requestAnimationFrame(() => {
      if (isCase) {
        window.scrollTo(0, 0);
      } else if (hash) {
        document
          .getElementById(hash.slice(1))
          ?.scrollIntoView();
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [hash, isCase, isHideout]);

  return (
    <>
      <div hidden={isHideout}>
        <Nav />

        <main>
          {isCase ? (
            project ? (
              <ProjectCaseStudy project={project} />
            ) : (
              <section className="case-shell">
                <h1>Project not found</h1>
                <a href="#projects">Back to projects</a>
              </section>
            )
          ) : (
            <>
              <Hero />
              <ProjectsSection />
              <NarrativeSection />
              <DocumentsSection />
              <About />
              <Recommendations />
              <Contact />
            </>
          )}
        </main>

        <Footer />
      </div>

      <AchievementSystem />

      {isHideout && <Hideout />}
    </>
  );
};

export default App;

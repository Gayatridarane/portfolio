import Typewriter from "./Typewriter";
import { useEffect, useState } from "react";
import profile from "./profile";
import Skills from "./Skills";
import Projects from "./Projects";
import Contact from "./Contact";

export default function App() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("theme") || "dark"; } catch { return "dark"; }
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("theme", theme); } catch {}
  }, [theme]);

  return (
    <>
      <nav>
        <strong>{profile.name}</strong>
        <div>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <button
            className="theme-btn"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </div>
      </nav>
      <main>
        <header>
          <img className="avatar" src={profile.photo} alt={profile.name} />
          <h1>Hi, I'm {profile.name}</h1>
                    <p className="role"><Typewriter words={profile.roles} /></p>
          <p>{profile.about}</p>
          <a className="button" href="#projects">See my work</a>
        </header>
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer>
        <a href={`mailto:${profile.email}`}>gayatridarane4@gmail.com</a> · <a href={profile.github}>https://github.com/Gayatridarane</a>
      </footer>
    </>
  );
}
import "./App.css";
import { Layout } from "./components/layout/Layout";
import { About } from "./components/sections/About";
import { Contact } from "./components/sections/Contact";
import { Home } from "./components/sections/Home";
import { Projects } from "./components/sections/Projects";
import { SkillsBanner } from "./components/sections/SkillsBanner";
import { Certificates } from "./components/ui/CertificateCarousel";
import { ThemeProvider } from "./context/ThemeContext";

export default function App() {
  return (
    <ThemeProvider>
      <Layout>
        <Home />
        <Projects />
        <About />
        <SkillsBanner />
        <Certificates />
        <Contact />
      </Layout>
    </ThemeProvider>
  );
}

'use client'
import NavBar from "./components/NavBar";
import Header from "./components/Header";
import About from "./components/About";
import Projects from "./components/Projects";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
    <NavBar />
    <Header />
    <About />
    <Projects />
    <Blog />
    <Contact />
    <Footer />
    </>
  );
}

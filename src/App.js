
import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contacts";
import Footer from "./components/Footer";
import "./index.css";
import Skill from "./components/Skills";

function App() {
  return (
    <>
      <Navbar />


      <Hero />

      <Skill/>
      
      <Projects />
      
      <About />

      <Contact />
      
      <Footer/>
      
    </>
  );
}

export default App;

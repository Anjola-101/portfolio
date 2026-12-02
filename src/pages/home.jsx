import React from "react";
import { Helmet } from "react-helmet-async";
import Hero from "../Component/Hero";
import Stack from "../Component/Stack";
import Projects from "../Component/Projects";
import About from "../Component/About";
import NavBar from "../Component/Navbar";

const Home = () => {
  return (
    <div>
      <Helmet>
        <title>Temenu Oluwanifemi — Frontend Developer</title>
        <meta name="description" content="Frontend developer crafting fast, beautiful web experiences." />
      </Helmet>
      <NavBar/>
      <Hero />
      <Stack />
      <Projects />
      <About />
    </div>
  );
};

export default Home;

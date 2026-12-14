import React from "react";
import {
  Hero,
  About,
  HomeExperience,
  HomeProjects,
  Education,
  QuickLinks,
  Contact,
} from "../components";
import MainLayout from "../layouts/MainLayout";

const HomePage = () => {
  return (
    <MainLayout headerExtra={<Hero />}>
      <About />
      <HomeExperience />
      <HomeProjects />
      <Education />
      <QuickLinks />
      <Contact />
    </MainLayout>
  );
};

export default HomePage;

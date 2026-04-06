import React from "react";
import About from "@/components/sections/About";
import Timeline from "@/components/sections/Timeline";
import Team from "@/components/sections/Team";

const AboutPage = () => {
  return (
    <div className="pt-20">
      <About />
      <Timeline />
      <Team />
    </div>
  );
};

export default AboutPage;
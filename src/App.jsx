import React from "react";
import Navbar from "./components/Navbar/Navbar";
import HeroSection from "./components/HeroSection/HeroSection";
import StatsSection from "./components/StatsSection/StatsSection";
import WhyChoose from "./components/WhyChoose/WhyChoose";
import DiscoverFile from "./components/DiscoverPage/DiscoverPage";
import WorkflowSimplified from "./components/WorkflowSimplified/WorkflowSimplified";
import JobFinder from "./components/JobFinder/JobFinder";
import CtaSection from "./components/CtaSection/CtaSection";
import Footer from "./components/Footer/Footer";
function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <StatsSection />
       <WhyChoose />
       <DiscoverFile/>
       <WorkflowSimplified/>
       <JobFinder/>
       <CtaSection />
      <Footer />
    </>
  );
}

export default App;

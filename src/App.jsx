import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import DataOverview from "./components/DataOverview";
import DataProtectionDetails from "./components/DataProtectionDetails";
import "./App.css";
import RelatedArticles from "./components/RelatedArticles";
import CallToAction from "./components/CallToAction";
import HeroBanner from "./components/HeroBanner";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App">
      <Navbar />
      <HeroSection />
      <DataOverview/>
      <DataProtectionDetails />
      <RelatedArticles/>
      <CallToAction/>
       <HeroBanner />
         <Footer />
    </div>
  );
}

export default App;

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import GalleryExperiencesSlider from "@/components/GalleryExperiencesSlider";
import Locations from "@/components/Locations";
import FAQ from "@/components/FAQ";
import AboutUs from "@/components/AboutUs";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <HowItWorks />
      <GalleryExperiencesSlider />
      <FAQ />
      <AboutUs />
      <Contact />
      <Locations />
    </>
  );
}
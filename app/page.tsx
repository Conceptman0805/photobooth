import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import GalleryExperiencesSlider from "@/components/GalleryExperiencesSlider";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <HowItWorks />
      <GalleryExperiencesSlider />
    </>
  );
}
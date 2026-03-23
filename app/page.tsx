import Hero from "@/components/Hero";
import CakeCard from "@/components/CakeCard";
import Gallery from "@/components/Gallery";
import ClassesSection from "@/components/ClassesSection";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import AboutUs from "@/components/AboutUs";
import OurSpecialties from "@/components/OurSpecialties";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fffaf5]">

      <Hero />
      <AboutUs />
       <OurSpecialties />

      <Gallery />
      <ClassesSection />
      <Testimonials />
      <CTA />
      <Footer />

    </main>
  );
}
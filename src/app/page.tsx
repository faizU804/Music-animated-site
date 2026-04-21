import HeroSection from "@/components/HeroSection";
import FeaturedCourses from "@/components/FeaturedCourses"
import WhyChooseUs from "@/components/WhyChooseUs";
import MusicSchoolTestimonialCards from "@/components/TestimonialCards";
import UpcomingWebinars from "@/components/UpcomingWebinars";
import Instructors from "@/components/Instructors";
import Footer from "@/components/Footer";

export default function Home() {
  return (
   <div>
    {/* bg-grid-white - we use when we enable the plugin and antialiased use to smooth the text */}
    <main className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02]">
        <HeroSection/>
        <FeaturedCourses />
        <WhyChooseUs />
        <MusicSchoolTestimonialCards />
        <UpcomingWebinars />
        <Instructors />
        <Footer/>
    </main>
   </div>
  );
}

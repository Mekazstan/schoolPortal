import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HeroCards from "@/components/HeroCards";
import FeaturedCourses from "@/components/FeaturedCourses";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Topbar />
      <Header />
      <Navbar />
      <Hero />
      <div className="relative z-20">
        <HeroCards />
      </div>
      <FeaturedCourses />
      <Footer />
    </main>
  );
}

import Header from "../component/Header";
import HeroSection from "../component/HeroSection";
import Features from "../component/Features";
import HowItWorks from "../component/HowItWorks";
import Trust from "../component/Trust";
import Testimonial from "../component/Testimonials";
import Pricing from "../component/Pricing"
import Footer from "../component/Footer"


export default function LandingPage() {
  return (
    <>
      <Header />
      <HeroSection />
      <Features />
      <HowItWorks />
      <Trust />
      <Testimonial />
      <Pricing />
      <Footer />
    </>
  )
}
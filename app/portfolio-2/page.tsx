import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Marquee from "../components/Marquee";
import Profile from "../components/Profile";
import Experience from "../components/Experience";
import Portfolio from "../components/Portfolio";
import Testimonials from "../components/Testimonials";
import Connect from "../components/Connect";
import Blog from "../components/Blog";
import Footer from "../components/Footer";

export default function PortfolioTwoPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Portfolio />
        <Testimonials />
        <Connect />
        <Marquee text="UX Design · App Design · Dashboard · Wireframe · User Research" tone="lime" />
        <Blog />
        <Profile />
      </main>
      <Footer />
    </>
  );
}

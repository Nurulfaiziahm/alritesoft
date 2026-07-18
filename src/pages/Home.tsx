import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Trusted from "../components/Trusted";
import Services from "../components/Services";
import Projects from "../components/Projects";
import Process from "../components/Process";
import Industries from "../components/Industries";
import WhyChoose from "../components/WhyChoose";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Trusted />
        <Services />
        <Projects />
        <Process />
        <Industries />
        <WhyChoose />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </>
  );
}

export default Home;
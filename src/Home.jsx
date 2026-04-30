import Feature from "./components/Features";
import Footer from "./components/Footer";
import Hero from "./components/Herosection";
import Navbar from "./components/Navbar";
import Simplify from "./components/Simplify";
import Testimonials from "./components/Testimonies";
import "./index.css";

const HomePage = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Feature />
      <Testimonials />
      <Simplify />
      <Footer />
    </>
  );
};

export default HomePage;

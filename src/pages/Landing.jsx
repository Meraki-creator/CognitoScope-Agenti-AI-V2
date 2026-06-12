import Background from "../components/Background";
import Hero from "../components/Hero";
import NeuralBackground from "../components/NeuralBackground";
import FloatingCards from "../components/FloatingCards";
import Navbar from "../components/Navbar";
import MouseGlow from "../components/MouseGlow";

function Landing() {
  return (
    <div className="app">

      <MouseGlow />

      <Background />
      <NeuralBackground />

      <Navbar />

      <FloatingCards />

      <Hero />

    </div>
  );
}

export default Landing;
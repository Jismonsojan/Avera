import { Benefits } from "./Components/Benefits";
import  Companies  from "./Components/Companies";
import { ConnectWithUs } from "./Components/ConnectWithUs";
import { Footer } from "./Components/Footer";
import { Hero } from "./Components/Hero";
import { Navbar } from "./Components/Navbar";
import { Specs } from "./Components/Specs";
import { SpotTrends } from "./Components/SpotTrends";
import { SuccessMap } from "./Components/SuccessMap";
import { Testimonial } from "./Components/Testimonial";

function App() {

  return (
    <>
    <Navbar />
    <Hero />
    <Companies />
    <Benefits />
    <SpotTrends />
    <Specs />
    <Testimonial />
    <SuccessMap />
    <ConnectWithUs />
    <Footer />
    </>
  )
}

export default App

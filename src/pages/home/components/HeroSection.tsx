import { Link } from "react-router-dom";
import heroImage from "../../../assets/hero-bg.jpg";

const Hero = () => {
  // const scrollToContact = () => {
  //   const element = document.getElementById("contact");
  //   element?.scrollIntoView({ behavior: "smooth" });
  // };

  return (
    <section id="home" className="relative min-h-screen flex items-center">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-[#071c48]/80" />

      <div className="relative container mx-auto px-6 text-center text-[#fafafa]">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Structured Capital and{" "}
            <span className="text-[#ffcc00]">Capacity for Africa</span>
          </h1>

          <p className="text-xl md:text-2xl mb-8 opacity-90 leading-relaxed">
            Leading financial advisory firm providing comprehensive finance,
            investment, and insurance solutions across Africa since 2003.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={"/contact"}>
            <button
              // onClick={scrollToContact}
              className="bg-[#ffcc00] hover:bg-[#e6b800] text-[#0b1120] px-8 py-4 text-lg rounded-md font-medium transition-colors shadow-md"
            >
              Start Your Journey
            </button>
            </Link>
           <Link to={"/services"}>
            <button
              // onClick={() =>
              //   document
              //     .getElementById("about")
              //     ?.scrollIntoView({ behavior: "smooth" })
              // }
              className="border-2 border-[#fafafa] text-[#fafafa] hover:bg-[#fafafa] hover:text-[#0b1120] px-8 py-4 text-lg rounded-md font-medium transition-colors"
            >
              Learn More
            </button>
           </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

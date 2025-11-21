import { motion } from "framer-motion";
import { 
  FaChartLine, 
  FaHandshake, 
  FaShieldCat, 
  FaRocket, 
  FaSackDollar, 
  FaBuildingColumns 
} from "react-icons/fa6";
import { useInView } from "react-intersection-observer";

const Services = () => {
   const { ref: titleRef, inView: titleInView } = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });
  const services = [
    {
      title: "Finance, Investment & Insurance Advisory",
      description:
        "Expert guidance in financial planning, investment management, and insurance advisory. Our seasoned professionals work closely with clients to develop personalized strategies.",
      icon: <FaChartLine className="text-[#071c48] text-5xl mx-auto mb-6" />
    },
    {
      title: "Structured Trade, Finance & Insurance",
      description:
        "Specialized structured trade solutions offering innovative finance and insurance options for businesses engaged in international trade across Africa and globally.",
      icon: <FaHandshake  className="text-[#071c48] text-5xl mx-auto mb-6" />
    },
    {
      title: "Insurance Capital & Capacity",
      description:
        "Trusted partner in risk management, assessing and enhancing insurance capital and capacity for businesses to strengthen financial resilience.",
      icon: <FaShieldCat className="text-[#071c48] text-5xl mx-auto mb-6" />
    },
    {
      title: "Project Finance and Insurance",
      description:
        "End-to-end support in project finance and insurance, facilitating successful implementation of diverse projects from funding to risk mitigation.",
      icon: <FaRocket className="text-[#071c48] text-5xl mx-auto mb-6" />
    },
    {
      title: "Capital Raising & Structuring",
      description:
        "Strategic advisory services to optimize capital structures. Expert structuring of financial arrangements that align with clients' objectives.",
      icon: <FaSackDollar className="text-[#071c48] text-5xl mx-auto mb-6" />
    },
    {
      title: "Acquisition Finance",
      description:
        "Developing opportunities through our network of relationships in acquisition finance, improving revenue-generating capacity through restructuring.",
      icon: <FaBuildingColumns className="text-[#071c48] text-5xl mx-auto mb-6" />
    }
  ];

  return (
    <section id="services" className="py-20 bg-[#fcfcfc] relative">
      <motion.div
      ref={titleRef}
      initial={{opacity: 0, y: -50}}
      animate={{opacity: titleInView ? 1 : 0, y: titleInView ? 0 : -50}}
      transition={{ duration: 1.5, ease: "easeInOut"}} 
      className="container mx-auto px-6 text-center">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold font-poppins text-[#0b1120] mb-6">Core Services</h2>
          <div className="w-24 h-1 bg-[#ffcc00] mx-auto mb-8"></div>
          <p className="text-xl text-[#6b7280] max-w-3xl mx-auto leading-relaxed">
            Comprehensive financial solutions tailored to meet your unique business needs across Africa.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-[#ffffff] border border-[#d8e0f2] shadow-{#ffffff} rounded-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-8"
            >
              {service.icon}
              <h3 className="text-xl font-semibold font-poppins text-[#0b1120] mb-3">
                {service.title}
              </h3>
              <p className="text-[#6b7280] inter leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Key Strengths CTA Section */}
        <div className="mt-20 bg-[#071c48] text-[#FAFAFA] rounded-2xl p-10 md:p-14 shadow-lg">
          <h3 className="text-3xl font-bold font-poppins mb-10">Key Strengths</h3>
          <div className="grid md:grid-cols-3 gap-10 text-center">
            <div>
              <h4 className="text-xl font-semibold font-poppins mb-3">Holistic Expertise</h4>
              <p className="opacity-90 font-inter">
                Multidisciplinary team bringing expertise in finance, investment, insurance, and project finance.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-semibold mb-3">Innovation</h4>
              <p className="opacity-90">
                Employing innovative strategies and structured trade solutions to meet evolving client needs.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-semibold mb-3">Risk Management</h4>
              <p className="opacity-90">
                Strong focus on risk management with comprehensive insurance solutions and capital optimization.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Services;

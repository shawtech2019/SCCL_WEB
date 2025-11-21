import { FiTrendingUp, FiGlobe, FiShield, FiUsers} from "react-icons/fi";
import Footer from "../../components/footer/Footer";
import { FaAngleRight } from "react-icons/fa6";

const ServicesPage = () => {
  const services = [
    {
      icon: <FiTrendingUp className="w-8 h-8 text-[#ffc105]" />,
      title: "Corporate Finance & Advisory",
      description: "Strategic financial advisory services including M&A, restructuring, and capital optimization",
      features: [
        "Mergers & Acquisitions Advisory",
        "Corporate Restructuring",
        "Financial Due Diligence",
        "Valuation Services",
        "Strategic Planning"
      ]
    },
    {
      icon: <FiGlobe className="w-8 h-8 text-[#ffc105]" />,
      title: "Capital Raising",
      description: "Comprehensive capital raising solutions across debt and equity markets",
      features: [
        "Equity Capital Markets",
        "Debt Capital Markets",
        "Private Placements",
        "Infrastructure Financing",
        "Project Finance"
      ]
    },
    {
      icon: <FiShield className="w-8 h-8 text-[#ffc105]" />,
      title: "Risk Management",
      description: "Sophisticated risk assessment and management strategies for complex transactions",
      features: [
        "Risk Assessment & Modeling",
        "Portfolio Risk Management",
        "Regulatory Compliance",
        "ESG Advisory",
        "Credit Risk Analysis"
      ]
    },
    {
      icon: <FiUsers className="w-8 h-8 text-[#ffc105]" />,
      title: "Investment Management",
      description: "Active portfolio management and investment strategies tailored to African markets",
      features: [
        "Portfolio Management",
        "Asset Allocation",
        "Alternative Investments",
        "Real Estate Investment",
        "Infrastructure Investment"
      ]
    }
  ];

  const industries = [
    "Telecommunications",
    "Financial Services",
    "Real Estate & Infrastructure",
    "Technology",
    "Healthcare",
    "Energy & Mining",
    "Manufacturing",
    "Agriculture"
  ];

  return (
    <div className="min-h-screen">
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-[#FAFAFA]/10 to-[#FFC105]/10">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl font-bold text-[#1c2333] font-poppins mb-6">Our Services</h1>
              <div className="w-24 h-1 bg-[#ffcc00] mx-auto mb-8"></div>
              <p className="text-xl text-[#647488] font-sans leading-relaxed">
                Comprehensive financial services designed to unlock value and drive growth across African markets
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <div key={index} className="bg-[#ffffff] border border-[#d8e0f2] shadow-{#ffffff} rounded-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300rounded-l p-8  duration-300">
                  <div className="flex items-center space-x-4 mb-4">
                    {service.icon}
                    <h3 className="text-2xl font-semibold text-[#1c2333] font-poppins">{service.title}</h3>
                  </div>
                  <p className="text-[#647488] font-inter mb-6">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-2">
                        <FaAngleRight className="w-4 h-4 text-[#ffc105]" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Industry Expertise */}
        <section className="py-20 bg-[#E5E9ED]/30">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-[#1c2333] font-poppins mb-6">Industry Expertise</h2>
              <div className="w-24 h-1 bg-[#ffcc00] mx-auto mb-8"></div>
              <p className="text-xl text-[#647488] max-w-3xl mx-auto">
                Deep sector knowledge across key African industries
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {industries.map((industry, index) => (
                <div key={index} className="bg-[#ffffff] border border-[#d8e0f2] shadow-{#ffffff} text-center rounded-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6">
                  <h3 className="font-semibold text-foreground">{industry}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-[#1c2333] font-poppins mb-6">Our Process</h2>
              <div className="w-24 h-1 bg-[#ffcc00] mx-auto"></div>
            </div>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  step: "01",
                  title: "Discovery",
                  description: "Understanding your business objectives and challenges"
                },
                {
                  step: "02", 
                  title: "Strategy",
                  description: "Developing tailored solutions and strategic roadmaps"
                },
                {
                  step: "03",
                  title: "Execution", 
                  description: "Implementing solutions with precision and expertise"
                },
                {
                  step: "04",
                  title: "Results",
                  description: "Delivering measurable outcomes and long-term value"
                }
              ].map((process, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#071C48] to-[#FFC105] rounded-full flex items-center justify-center text-[#FAFAFA] font-sans font-bold text-xl mx-auto mb-4">
                    {process.step}
                  </div>
                  <h3 className="text-xl font-semibold text-[#1c2333] mb-2">{process.title}</h3>
                  <p className="text-[#647488] text-sm">{process.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-[#071C48] to-[#071C48]/80">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold text-[#FAFAFA] font-poppins mb-6">Ready to Get Started?</h2>
            <p className="text-xl text-[#FAFAFA]/90 font-inter mb-8 max-w-2xl mx-auto">
              Let's discuss how our expertise can help drive your business forward
            </p>
            <button className="bg-white text-[#071C48] hover:bg-white/90 px-8 py-3 font-semibold rounded-md transition-colors inline-flex items-center">
              Contact Our Team
              <FaAngleRight className="ml-2 w-4 h-4" />
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ServicesPage;
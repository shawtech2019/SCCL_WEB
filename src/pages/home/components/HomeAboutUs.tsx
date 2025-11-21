import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const About = () => {
   const { ref: titleRef, inView: titleInView } = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  // const { ref: statsRef, inView: statsInView } = useInView({
  //   triggerOnce: false,
  //   threshold: 0.1,
  // });
  const stats = [
    { value: "$500M+", label: "Portfolio Valuation Managed" },
    { value: "20+", label: "Years of Experience" },
    { value: "6", label: "Experience in African Countries" },
    { value: "$50M+", label: "Recent Capital Raised" },
  ];

  return (
    <section id="about" className="py-20 bg-[#f2f2f2]">
      <motion.div 
      ref={titleRef}
      initial={{opacity: 0, y: -50}}
      animate={{opacity: titleInView ? 1 : 0, y: titleInView ? 0 : -50}}
      transition={{ duration: 1.5, ease: "easeInOut"}}
      className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-poppins text-[#0b1120] mb-6">About SCCL</h2>
          <div className="w-24 h-1 bg-[#ffcc00] mx-auto mb-8"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold font-poppins text-[#0b1120]">
              Leading Financial Advisory Excellence Since 2003
            </h3>

            <p className="text-[#6b7280] leading-relaxed">
              Structured Capital Company Limited (SCCL) is a leading financial
              advisory firm committed to providing a comprehensive suite of
              services to individuals and businesses. With a focus on finance,
              investment, and insurance advisory, SCCL excels in delivering
              strategic solutions tailored to meet the unique needs of its
              clients.
            </p>

            <p className="text-[#6b7280] leading-relaxed">
              Since April 2003, we have provided niche financial advisory
              services to our growing clientele and industries. Our networks,
              partnerships, and clientele are expanding to West and Southern
              Africa in the Oil and Gas, Energy, Finance, Insurance, and
              Reinsurance Communities.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              {[
                "Structured Finance",
                "Project Finance",
                "Capital Advisory",
              ].map((service, i) => (
                <div
                  key={i}
                  className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
                >
                    
                  <span className="text-sm text-[#6b7280]">{service}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-[#ffffff] text-center p-6 rounded-[20px] border border-[#e3e8ef] hover:shadow-lg transition-shadow"
              >
                <div className="text-3xl font-bold text-[#0b1120] mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-[#6b7280]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Portfolio = () => {
   const { ref: titleRef, inView: titleInView } = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });
  const achievements = [
    {
      title: "Portfolio Management",
      value: "$500M+",
      description: "Managed portfolio valuation across telecommunications, IT, electronic payments and insurance industries"
    },
    {
      title: "Bank Subsidiaries Turnaround",
      value: "$550M",
      description: "Total assets coordinated including PMI, Trustees, Insurance, Pension Fund Custodian, and Capital Markets"
    },
    {
      title: "Pan-African Investments",
      value: "$30M",
      description: "Investment asset portfolio spanning Nigeria, Botswana, Kenya, Cameroun and Ivory Coast"
    },
    {
      title: "Housing Development",
      value: "$65M+",
      description: "Capital raised for residential developments including 80 units completed and 150 units in progress"
    },
    {
      title: "Luxury Housing Abuja",
      value: "$50M",
      description: "Successful debt capital closing for 120 units of fully detached luxury housing development"
    },
    {
      title: "Assets Under Management",
      value: "$250M+",
      description: "Total assets currently managed across various investment vehicles and strategies"
    }
  ];

  return (
    <section className="py-20 bg-[#F2F2F2]">
      <motion.div
      ref={titleRef}
      initial={{opacity: 0, y: -50}}
      animate={{opacity: titleInView ? 1 : 0, y: titleInView ? 0 : -50}}
      transition={{ duration: 1.5, ease: "easeInOut"}}
      className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-poppins text-[#0b1120] mb-6">Transaction Highlights</h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-8"></div>
          <p className="text-xl text-[#6b7280] max-w-3xl mx-auto">
            Our track record of successful transactions and portfolio management across African markets
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => (
            <div key={index} className="bg-[#ffffff] border border-[#d8e0f2] rounded-[12px] text-center hover:shadow-lg transition-all duration-300">
              <div className="p-6">
                <div className="text-3xl font-bold font-sans text-[#ffcc00] mb-2">{achievement.value}</div>
                <h3 className="text-lg font-semibold text-[#0b1120] font-sans mb-4">{achievement.title}</h3>
                <p className="text-[#6b7280] text-sm font-inter leading-relaxed">{achievement.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-[linear-gradient(135deg,#071C48,#0A2A6B)] from-primary to-primary/80 text-[#fafafa] rounded-2xl p-8 inline-block">
            <h3 className="text-2xl font-bold font-poppins mb-4">Deal Pipeline</h3>
            <div className="text-4xl font-bold font-sans text-[#ffcc00]">$500M</div>
            <p className="mt-2 opacity-90">Deal Advisory Pipeline and Capital raising in process</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Portfolio;
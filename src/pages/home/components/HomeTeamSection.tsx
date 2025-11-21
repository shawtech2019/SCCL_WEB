import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Team = () => {
   const { ref: titleRef, inView: titleInView } = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });
  const teamMembers = [
    {
      name: "Nkem Odibeli",
      title: "Managing Director/CEO",
      experience: "35+ years",
      background: "Founding Partner since 2003. Previously at Citibank, Cornerstone Insurance, Royal Exchange Group, Continental Reinsurance, and African Capital Alliance.",
      credentials: "B.Sc Finance, MSc Marketing (University of Lagos), FCIB, FCCA (UK), Certified Project Finance Specialist (AAFM)"
    },
    {
  name: "Chidinma Odibeli",
  title: "Senior Finance Executive",
  experience: "20+ years",
  background: "Chidinma Odibeli is a seasoned Senior Finance Executive with extensive experience in banking, financial management, and strategic operations. She holds a Pharmacy degree from the University of Nigeria, Nsukka, and an MBA from Pan-Atlantic University, Lagos, combining analytical depth with strategic business acumen.",
  credentials: "B.Pharm (University of Nigeria, Nsukka), MBA (Pan-Atlantic University, Lagos)"
},
    {
      name: "Elias Eze", 
      title: "General Manager Operations",
      experience: "20+ years",
      background: "Extensive experience in banking, pension management, fin-tech and real estate. Previously at Citibank Nigeria and First Guarantee Pension Plc.",
      credentials: "B.Sc Business Administration (University of Lagos), MBA Marketing (ESUT Business School)"
    }
  ];

  const otherTeam = [
    { name: "Promise Victor-Obodo", title: "Chief Financial Officer" },
    { name: "Temitope Olamide", title: "Group Finance and Advisory" }, 
    { name: "Kanyisola Okemakinde", title: "Group Investor Relations" }
  ];

  return (
    <section id="team" className="py-20">
      <motion.div
      ref={titleRef}
      initial={{opacity: 0, y: -50}}
      animate={{opacity: titleInView ? 1 : 0, y: titleInView ? 0 : -50}}
      transition={{ duration: 1.5, ease: "easeInOut"}} 
      className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-poppins text-[#0b1120] mb-6">Our Leadership Team</h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-8"></div>
          <p className="text-xl text-[#6b7280] font-inter max-w-4xl mx-auto">
            Highly qualified professionals with an average of 35 years post-qualification experience 
            across the financial services industry
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-card border border-[#d8e0f2] rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <h3 className="text-xl font-semibold font-poppins mb-2 text-[#071c48]">{member.name}</h3>
                <p className="text-[#ffcc00] font-inter font-semibold">{member.title}</p>
                <p className="text-sm text-[#6b7280]">{member.experience} experience</p>
              </div>
              <div className="space-y-4">
                <p className="text-[#6b7280] leading-relaxed">{member.background}</p>
                <div className="border-t border-[#d8e0f2] pt-4">
                  <p className="text-sm text-[#6b7280]">
                    <span className="font-medium">Credentials:</span> {member.credentials}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#F2F2F2]/80 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-center mb-8 font-poppins text-[#0b1120]">Executive Team</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {otherTeam.map((member, index) => (
              <div key={index} className="bg-[#ffffff] border border-[#d8e0f2] rounded-lg text-center p-6">
                <h4 className="font-semibold font-poppins text-[#071c48] mb-1">{member.name}</h4>
                <p className="text-sm text-[#6b7280] font-inter">{member.title}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-[#6b7280] font-inter font-medium text-sm max-w-4xl mx-auto leading-relaxed">
            Our partners have held various senior roles including Senior Investment Officers, 
            Group Heads of Corporate Finance and Investment Banking, Executive Directors and CEOs 
            of Insurance companies, Banks, and Private Equity Firms across leading institutions 
            such as Citibank, Union Bank of Nigeria, African Capital Alliance, and Continental Reinsurance.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default Team;
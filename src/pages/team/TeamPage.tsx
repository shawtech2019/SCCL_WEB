import Footer from "../../components/footer/Footer";
import Team from "../home/components/HomeTeamSection";

const TeamPage = () => {
  // const leadership = [
  //   {
  //     name: "Segun Aina",
  //     position: "Managing Director & CEO",
  //     initials: "SA",
  //     bio: "Seasoned investment banking professional with over 15 years of experience in African capital markets. Previously held senior positions at leading international banks.",
  //     expertise: ["Investment Banking", "Capital Markets", "M&A", "Corporate Finance"],
  //     education: "MBA - London Business School, BSc Economics - University of Lagos"
  //   },
  //   {
  //     name: "Adebayo Ogundimu",
  //     position: "Chief Investment Officer",
  //     initials: "AO", 
  //     bio: "Investment expert with deep knowledge of African markets and extensive experience in portfolio management and risk assessment.",
  //     expertise: ["Portfolio Management", "Risk Management", "Alternative Investments", "ESG"],
  //     education: "CFA, MSc Finance - LSE, BSc Mathematics - University of Ibadan"
  //   },
  //   {
  //     name: "Folake Adeniji",
  //     position: "Head of Corporate Finance",
  //     initials: "FA",
  //     bio: "Corporate finance specialist with proven track record in M&A transactions and capital raising across multiple African markets.",
  //     expertise: ["M&A Advisory", "Capital Raising", "Financial Modeling", "Due Diligence"],
  //     education: "MBA - INSEAD, ACA, BSc Accounting - Covenant University"
  //   },
  //   {
  //     name: "David Okoye", 
  //     position: "Head of Risk & Compliance",
  //     initials: "DO",
  //     bio: "Risk management professional with extensive experience in regulatory compliance and operational risk across financial institutions.",
  //     expertise: ["Risk Management", "Regulatory Compliance", "Operational Risk", "Internal Audit"],
  //     education: "MSc Risk Management - Imperial College, FRM, BSc Finance - UNILAG"
  //   }
  // ];

  const advisors = [
    {
      name: "Prof. Akin Oyebode",
      position: "Senior Advisor - Legal & Regulatory",
      initials: "AO",
      background: "Former Attorney General of Lagos State, leading corporate law expert"
    },
    {
      name: "Sir Michael Davies",
      position: "International Advisory Board",
      initials: "MD", 
      background: "Former Managing Director, Goldman Sachs International"
    },
    {
      name: "Dr. Ngozi Okonjo-Iweala",
      position: "Strategic Advisor",
      initials: "NO",
      background: "Former Finance Minister of Nigeria, current DG of WTO"
    }
  ];

  return (
    <div className="min-h-screen">
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-[#FAFAFA/10 to-[#FFC105]/10">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl font-bold text-[#1c2333] font-poppins mb-6">Our Team</h1>
              <div className="w-24 h-1 bg-[#ffcc00] mx-auto mb-8"></div>
              <p className="text-xl text-[#647488] font-inter leading-relaxed">
                Meet the experienced professionals driving SCCL's success across African markets
              </p>
            </div>
          </div>
        </section>

        {/* Leadership Team */}
        {/* <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-[#1c2333] font-poppins mb-6">Leadership Team</h2>
              <div className="w-24 h-1 bg-[#ffcc00] mx-auto"></div>
            </div>
            <div className="grid lg:grid-cols-2 gap-8">
              {leadership.map((member, index) => (
                <div key={index} className="bg-[#ffffff] border border-[#d8e0f2] shadow-{#ffffff} rounded-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300rounded-l p-16  duration-300">
                  <div className="flex items-start space-x-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-[#071C48] to-[#FFC105] rounded-full flex items-center justify-center text-[#fafafa] font-poppins text-xl font-bold flex-shrink-0">
                      {member.initials}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-[#1C2333] mb-1">{member.name}</h3>
                      <p className="text-[#FFC105] font-semibold mb-4">{member.position}</p>
                      <p className="text-[#647488] text-sm mb-4 leading-relaxed">{member.bio}</p>
                      <div className="mb-4">
                        <h4 className="font-semibold text-[#1c2333] mb-2">Expertise:</h4>
                        <div className="flex flex-wrap gap-2">
                          {member.expertise.map((skill, skillIndex) => (
                            <span key={skillIndex} className="bg-[#ffc105]/80 text-[#1c2333] font-bold px-3 py-1 rounded-full text-xs">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-[#1c2333] mb-1">Education:</h4>
                        <p className="text-[#647488] text-xs">{member.education}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section> */}
        <Team />

        {/* Advisory Board */}
        <section className="py-20 bg-[#E5E9ED]/30">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-[#1c2333] font-poppins mb-6">Advisory Board</h2>
              <div className="w-24 h-1 bg-[#ffcc00] mx-auto mb-8"></div>
              <p className="text-xl text-[#647488] font-inter max-w-3xl mx-auto">
                Distinguished advisors providing strategic guidance and industry expertise
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {advisors.map((advisor, index) => (
                <div key={index} className="bg-[#ffffff] border border-[#d8e0f2] shadow-{#ffffff} text-center rounded-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300rounded-l p-8  duration-300">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#071C48] to-[#ffc105] rounded-full flex items-center justify-center text-[#fafafa] font-bold mx-auto mb-4">
                    {advisor.initials}
                  </div>
                  <h3 className="text-xl font-bold text-[#1c2333] mb-2">{advisor.name}</h3>
                  <p className="text-[#ffc105] font-semibold mb-3">{advisor.position}</p>
                  <p className="text-[#647488] text-sm">{advisor.background}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Culture & Values */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold font-poppins text-[#1c2333] mb-6">Our Culture</h2>
              <div className="w-24 h-1 bg-[#ffc105] mx-auto"></div>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Collaborative Excellence",
                  description: "We believe in the power of teamwork and shared expertise to deliver exceptional results"
                },
                {
                  title: "Continuous Learning",
                  description: "Our team is committed to staying at the forefront of industry developments and best practices"
                },
                {
                  title: "Client-Centric Approach",
                  description: "Every decision we make is guided by our commitment to creating value for our clients"
                }
              ].map((value, index) => (
                <div key={index} className="bg-[#ffffff] border border-[#d8e0f2] shadow-{#ffffff} rounded-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center p-16">
                  <h3 className="text-xl font-bold text-[#1c2333] font-poppins mb-4">{value.title}</h3>
                  <p className="text-[#647488] font-sans text-sm leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Join Our Team */}
        {/* <section className="py-20 bg-gradient-to-r from-primary to-primary/80">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold text-primary-foreground mb-6">Join Our Team</h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              We're always looking for talented professionals to join our growing team
            </p>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 inline-block">
              <p className="text-primary-foreground mb-4">Interested in a career with SCCL?</p>
              <p className="text-primary-foreground/80 text-sm">Send your CV to careers@sccl.com</p>
            </div>
          </div>
        </section> */}
      </main>
      <Footer />
    </div>
  );
};

export default TeamPage;
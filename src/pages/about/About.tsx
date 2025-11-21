import { FaMapMarkerAlt } from "react-icons/fa";
import Footer from "../../components/footer/Footer";
import { FaBriefcase, FaGlobe } from "react-icons/fa6";


const AboutPage = () => {
  return (
    <div className="min-h-screen">
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-[#FAFAFA/10 to-[#FFC105]/10">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl font-bold text-[#1c2333] font-poppins mb-6">About SCCL</h1>
              <div className="w-24 h-1 bg-[#ffcc00] mx-auto mb-8"></div>
              <p className="text-xl text-[#647488] leading-relaxed">
                Structured Capital Company Limited is a leading independent investment banking and corporate advisory firm 
                specializing in structured finance, capital raising, and strategic advisory services across African markets.
              </p>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-[#1c2333] font-poppins mb-6">Our Story</h2>
                <div className="space-y-6 text-[#647488] font-sans">
                  <p>
                    Founded with a vision to bridge the gap between capital and opportunity across Africa, 
                    SCCL has established itself as a trusted partner for businesses seeking growth capital 
                    and strategic guidance.
                  </p>
                  <p>
                    Our deep understanding of African markets, combined with global best practices, 
                    enables us to deliver innovative financial solutions that drive sustainable growth 
                    and create lasting value for our clients.
                  </p>
                  <p>
                    With offices strategically located across key African financial centers, we maintain 
                    close proximity to our clients while leveraging our extensive network of international 
                    partners and investors.
                  </p>
                </div>
              </div>
              <div className="bg-gradient-to-br from-[#071C48]/5 to-[#FFC105]/5 p-8 rounded-2xl">
                <h3 className="text-2xl font-bold text-foreground mb-6">Key Milestones</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-3 h-3 bg-[#FFC105] rounded-full mt-2"></div>
                    <div>
                      <div className="font-semibold text-[#1C2333] font-sans">2018</div>
                      <div className="text-sm text-[#64748B] font-poppins">Company founded with focus on African markets</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-3 h-3 bg-[#ffc105] rounded-full mt-2"></div>
                    <div>
                      <div className="font-semibold text-[#1c2333] font-sans">2020</div>
                      <div className="text-sm text-[#647488]">Expanded operations across 5 African countries</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-3 h-3 bg-[#ffc105] rounded-full mt-2"></div>
                    <div>
                      <div className="font-semibold text-[#1c2333] font-sans">2022</div>
                      <div className="text-sm text-[#647488] font-poppins">Surpassed $500M in managed portfolio value</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-3 h-3 bg-[#ffc105] rounded-full mt-2"></div>
                    <div>
                      <div className="font-semibold text-[#1c2333] font-sans">2024</div>
                      <div className="text-sm text-[#647488]">Launched dual headquarters in Lagos and London</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-20 bg-[#E5E9ED]/30">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-[#1c2333] font-poppins mb-6">Our Values</h2>
              <div className="w-24 h-1 bg-[#ffcc00] mx-auto"></div>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  title: "Integrity",
                  description: "We maintain the highest ethical standards in all our business dealings"
                },
                {
                  title: "Excellence",
                  description: "We strive for excellence in every transaction and client relationship"
                },
                {
                  title: "Innovation",
                  description: "We embrace innovative solutions to meet evolving market needs"
                },
                {
                  title: "Partnership",
                  description: "We build long-term partnerships based on trust and mutual success"
                }
              ].map((value, index) => (
                <div key={index} className="bg-[#ffffff] border border-[#d8e0f2] shadow-{#ffffff} rounded-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center p-6">
                  <h3 className="text-xl font-semibold text-[#1c2333] font-poppins mb-4">{value.title}</h3>
                  <p className="text-[#647488] font-inter text-sm">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

{/* Global Presence */}
<section className="py-20">
  <div className="container mx-auto px-6">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-bold text-[#1c2333] font-poppins mb-6">Global Presence</h2>
      <div className="w-24 h-1 bg-[#ffcc00] mx-auto mb-8"></div>
      <p className="text-xl text-[#647488] font-inter max-w-3xl mx-auto">
        Strategically positioned across key financial centers to serve our clients better
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-8">
      {/* Lagos Card */}
      <div className="bg-[#ffffff] border border-[#d8e0f2] shadow-{#ffffff} rounded-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-8">
        <h3 className="text-2xl font-semibold text-[#1c2333] font-sans mb-4">Lagos, Nigeria</h3>
        <p className="text-[#647488] font-inter mb-4">
          Our African headquarters, positioned in the heart of West Africa's financial hub
        </p>
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2 mb-4">
            <FaMapMarkerAlt style={{ color: "#071c48", fontSize: 18 }} />
            <span>Victoria Island, Lagos</span>
          </div>
          <div className="flex items-center gap-2 mb-4">
            <FaGlobe style={{ color: "#071c48", fontSize: 18 }} />
            <span>Serving: Nigeria, Ghana, Cameroon, Ivory Coast</span>
          </div>
          <div className="flex items-center gap-2 mb-4">
            <FaBriefcase style={{ color: "#071c48", fontSize: 18}} />
            <span>Focus: Local market expertise, government relations</span>
          </div>
        </div>
      </div>

      {/* London Card */}
      <div className="bg-[#ffffff] border border-[#d8e0f2] shadow-{#ffffff} rounded-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-8">
        <h3 className="text-2xl font-semibold text-[#1c2333] font-sans mb-4">London, UK</h3>
        <p className="text-[#647488] font-inter mb-4">
          Our international headquarters, connecting African opportunities with global capital
        </p>
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2 mb-4">
            <FaMapMarkerAlt style={{ color: "#071c48", fontSize: 20 }} />
            <span>Canary Wharf, London</span>
          </div>
          <div className="flex items-center gap-2 mb-4">
            <FaGlobe style={{ color: "#071c48", fontSize: 18 }} />
            <span>Serving: International investors, global partnerships</span>
          </div>
          <div className="flex items-center gap-2 mb-4">
            <FaBriefcase style={{ color: "#071c48", fontSize: 20 }} />
            <span>Focus: Capital markets, international advisory</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
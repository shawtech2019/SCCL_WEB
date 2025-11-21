
import { FiMapPin, FiPhone, FiMail, FiClock, FiGlobe } from "react-icons/fi";
import { HiOutlineOfficeBuilding } from "react-icons/hi";
import Header from "../../components/navigation/Header";
import Footer from "../../components/footer/Footer";

const ContactPage = () => {
  const offices = [
    {
      city: "Lagos",
      country: "Nigeria",
      address: "Plot 7 Block 84 Lekki Phase 1 Lagos",
      phone: "+234 1 123 4567",
      email: "info@scclcapital.com",
      hours: "Monday - Friday: 8:00 AM - 6:00 PM WAT"
    },
    {
      city: "London", 
      country: "United Kingdom",
      address: "25 Canada Square, Canary Wharf, London E14 5LQ, United Kingdom",
      phone: "+44 20 7123 4567",
      email: "london@sccl.com", 
      hours: "Monday - Friday: 9:00 AM - 6:00 PM GMT"
    }
  ];

  const contactReasons = [
    "Investment Advisory",
    "Capital Raising",
    "M&A Advisory", 
    "Risk Management",
    "General Inquiry",
    "Media Inquiry",
    "Career Opportunities"
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-[#FAFAFA/10 to-[#FFC105]/10">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl font-bold text-[#1c2333] font-poppins mb-6">Contact Us</h1>
              <div className="w-24 h-1 bg-[#FFC105] mx-auto mb-8"></div>
              <p className="text-xl text-[#647488] font-sans leading-relaxed">
                Get in touch with our team to discuss how we can help achieve your financial objectives
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="bg-[#ffffff] border border-[#d8e0f2] shadow-{#ffffff} rounded-lg p-8">
                <h2 className="text-2xl font-semibold text-[#1c2333] mb-6">Send us a Message</h2>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-[#1c2333] mb-2">First Name *</label>
                      <input 
                        id="firstName" 
                        className="w-full px-3 py-2 border-[1px] border-[#a9a6a6] bg-[#f2f2f2] rounded-md text-sm text-[#647488] focus:outline-none focus:ring-1 focus:ring-[#f2e9cd]" 
                        placeholder="Enter your first name" 
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-[#1c2333] mb-2">Last Name *</label>
                      <input 
                        id="lastName" 
                        className="w-full px-3 py-2 border-[1px] border-[#a9a6a6] bg-[#f2f2f2] rounded-md text-sm text-[#647488] focus:outline-none focus:ring-1 focus:ring-[#f2e9cd]" 
                        placeholder="Enter your last name" 
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#1c2333] mb-2">Email Address *</label>
                    <input 
                      id="email" 
                      type="email" 
                      className="w-full px-3 py-2 border-[1px] border-[#a9a6a6] bg-[#f2f2f2] rounded-md text-sm text-[#647488] focus:outline-none focus:ring-1 focus:ring-[#f2e9cd]" 
                      placeholder="Enter your email address" 
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-[#1c2333] mb-2">Company</label>
                    <input 
                      id="company" 
                      className="w-full px-3 py-2 border-[1px] border-[#a9a6a6] bg-[#f2f2f2] rounded-md text-sm text-[#647488] focus:outline-none focus:ring-1 focus:ring-[#f2e9cd]" 
                      placeholder="Enter your company name" 
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-[#1c2333] mb-2">Phone Number</label>
                    <input 
                      id="phone" 
                      className="w-full px-3 py-2 border-[1px] border-[#a9a6a6] bg-[#f2f2f2] rounded-md text-sm text-[#647488] focus:outline-none focus:ring-1 focus:ring-[#f2e9cd]" 
                      placeholder="Enter your phone number" 
                    />
                  </div>
                  <div>
                    <label htmlFor="reason" className="block text-sm font-medium text-[#1c2333] mb-2">Reason for Contact</label>
                    <select 
                      id="reason" 
                      className="w-full px-3 py-2 border-[1px] border-[#a9a6a6] bg-[#f2f2f2] rounded-md text-sm text-[#647488] focus:outline-none focus:ring-1 focus:ring-[#f2e9cd]"
                    >
                      <option value="">Select a reason</option>
                      {contactReasons.map((reason, index) => (
                        <option key={index} value={reason}>{reason}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-[#1c2333] mb-2">Message *</label>
                    <textarea 
                      id="message" 
                      rows={6}
                      className="w-full px-3 py-2 border-[1px] border-[#a9a6a6] bg-[#f2f2f2] rounded-md text-sm text-[#647488] focus:outline-none focus:ring-1 focus:ring-[#f2e9cd] resize-none" 
                      placeholder="Tell us about your requirements or inquiry"
                    />
                  </div>
                  <button 
                    type="button"
                    className="w-full bg-[#071c47] hover:bg-[#071c47]/90 text-[#fcfcfc] px-6 py-3 rounded-md font-medium transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              </div>

              {/* Contact Information */}
              <div className="space-y-8">
                <div className="bg-[#ffffff] border border-[#d8e0f2] shadow-{#ffffff} rounded-lg  p-8">
                  <h2 className="text-2xl font-semibold text-[#1c2333] font-poppins mb-6">Let's Connect</h2>
                  <p className="text-[#647488] font-sans mb-6">
                    Whether you're looking for investment advisory, capital raising, or strategic guidance, 
                    our team is ready to help you achieve your objectives.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <FiMail className="w-5 h-5 text-[#FFC105]" />
                      <span>info@sccl.com</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <FiGlobe className="w-5 h-5 text-[#FFC105]" />
                      <span>www.sccl.com</span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#ffffff] border border-[#d8e0f2] shadow-{#ffffff} rounded-lg p-8">
                  <h3 className="text-xl font-semibold font-poppins text-[#1c2333] mb-4">Quick Response Promise</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start space-x-3">
                      <FiClock className="w-4 h-4 text-[#FFC105] mt-1" />
                      <span>General inquiries: Response within 24 hours</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <FiClock className="w-4 h-4 text-[#FFC105] mt-1" />
                      <span>Investment opportunities: Response within 4 hours</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <FiClock className="w-4 h-4 text-[#FFC105] mt-1" />
                      <span>Urgent matters: Same day response</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Office Locations */}
        <section className="py-20 bg-accent/30">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-[#1c2333] font-poppins mb-6">Our Offices</h2>
              <div className="w-24 h-1 bg-[#ffc105] mx-auto mb-8"></div>
              <p className="text-xl text-[#647488] font-sans max-w-3xl mx-auto">
                Visit us at our offices in Lagos and London
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {offices.map((office, index) => (
                <div key={index} className="bg-[#ffffff] border border-[#d8e0f2] shadow-{#ffffff} rounded-lg p-8">
                  <div className="flex items-center space-x-3 mb-6">
                    <HiOutlineOfficeBuilding className="w-6 h-6 text-[#ffc105]" />
                    <h3 className="text-2xl font-semibold text-[#1c2333]">{office.city}, {office.country}</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <FiMapPin className="w-5 h-5 text-[#ffc105] mt-1" />
                      <div>
                        <p className="font-semibold text-[#1c2333]">Address</p>
                        <p className="text-sm text-[#647488]">{office.address}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <FiPhone className="w-5 h-5 text-[#ffc105]" />
                      <div>
                        <p className="font-semibold text-[#1c2333]">Phone</p>
                        <p className="text-sm text-[#647488]">{office.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <FiMail className="w-5 h-5 text-[#ffc105]" />
                      <div>
                        <p className="font-semibold text-[#1c2333]">Email</p>
                        <p className="text-sm text-[#647488]">{office.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <FiClock className="w-5 h-5 text-[#ffc105]" />
                      <div>
                        <p className="font-semibold text-[#1c2333]">Business Hours</p>
                        <p className="text-sm text-[#647488]">{office.hours}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Emergency Contact */}
        {/* <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="bg-card border border-border rounded-lg max-w-2xl mx-auto text-center p-8 bg-gradient-to-br from-primary/5 to-secondary/5">
              <h2 className="text-2xl font-semibold text-foreground mb-6">Emergency Contact</h2>
              <p className="text-muted-foreground mb-6">
                For urgent financial matters requiring immediate attention outside business hours
              </p>
              <div className="space-y-2">   
                <p className="font-semibold text-foreground">24/7 Emergency Line</p>
                <p className="text-lg text-secondary">+234 1 123 4567 (Lagos)</p>
                <p className="text-lg text-secondary">+44 20 7123 4567 (London)</p>
              </div>
            </div>
          </div>
        </section> */}
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;

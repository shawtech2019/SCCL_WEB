import { Link } from "react-router-dom";

const Contact = () => {
  
  const locations = [
    {
      city: "Lagos",
      country: "Nigeria", 
      address: "Plot 7B, Block 84, Lekki Phase 1, Lagos, Nigeria",
      phone: "+234 803 402 1885",
      email: "info@structuredcapital.com"
    },
    {
      city: "New York",
      country: "USA",
      address: "205 East 94th Street, #4RW New York, 10128",
      phone: "+1 201-954-9854",
      email: "info@capital.com"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-[#071c48] text-[#FAFAFA]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-poppins mb-4">Contact Us</h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-8"></div>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Ready to transform your financial future? Get in touch with our expert team
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {locations.map((location, index) => (
            <div key={index} className="bg-primary-foreground/10 border border-primary-foreground/20 rounded-lg hover:bg-primary-foreground/15 transition-colors">
              <div className="p-6">
                <h3 className="text-[#ffcc00] text-xl font-semibold mb-4">{location.city}, {location.country}</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Address</h4>
                    <p className="opacity-90">{location.address}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Phone</h4>
                    <a href={`tel:${location.phone}`} className="opacity-90 hover:text-[#ffc105] transition-colors">
                      {location.phone}
                    </a>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Email</h4>
                    <a href={`mailto:${location.email}`} className="opacity-90 hover:text-[#ffc105] transition-colors">
                      {location.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <div className="bg-[#253048] rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Our Commitment</h3>
            <p className="opacity-90 leading-relaxed mb-6">
              At Structured Capital Company Limited (SCCL), we are dedicated to empowering our clients 
              with strategic financial solutions. Whether it's navigating complex trade transactions, 
              optimizing insurance capacity, or raising capital for ambitious projects, SCCL stands 
              as a trusted partner committed to excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <Link to={"/contact"}>
              <button 
                className="bg-[#cda60a] hover:bg-secondary/90 font-inter text-[#0b1120] px-8 py-3 rounded-md font-medium transition-colors"
                // onClick={() => window.open('mailto:info@structuredcapital.com', '_blank')}
              >
                Start a Conversation
              </button>
             </Link>
             <Link to={"/services"}>
              <button 
                className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-3 rounded-md font-medium transition-colors"
                // onClick={() => window.open('https://scclcapital.com', '_blank')}
              >
                Learn More
              </button>
             </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
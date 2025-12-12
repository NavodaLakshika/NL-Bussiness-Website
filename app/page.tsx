import { ArrowRight, CheckCircle, Star, TrendingUp, Shield, Paintbrush, Rocket, Palette, Code, Layers, Sparkles } from 'lucide-react'
import Link from 'next/link'

export default function MaterialHomePage() {
  const features = [
    {
      icon: <Paintbrush className="w-6 h-6" />,
      title: "Material Design",
      description: "Beautiful UI components following Google's Material Design guidelines"
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: "Next.js 14",
      description: "Built with the latest Next.js features including App Router"
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: "Customizable",
      description: "Easy to customize colors, typography, and components"
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: "Clean Code",
      description: "Well-structured, commented code for easy customization"
    },
    {
      icon: <Layers className="w-6 h-6" />,
      title: "Multiple Layouts",
      description: "Pre-designed pages for dashboards, landing pages, and more"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Regular Updates",
      description: "Frequent updates with new components and features"
    }
  ]

  const highlights = [
    "60+ Material Design Components",
    "8 Example Pages Included",
    "Dark & Light Mode Support",
    "Fully Responsive Design",
    "TypeScript Support",
    "Next.js 14 Ready"
  ]

  const testimonials = [
    {
      name: "Michael Rodriguez",
      role: "CEO, TechStart Inc.",
      content: "Navoda Lakshika transformed our outdated website into a modern, high-converting platform. Their attention to detail is exceptional.",
      avatar: "MR",
      color: "bg-purple-500"
    },
    {
      name: "Sarah Thompson",
      role: "Marketing Director",
      content: "The ERP system they built streamlined our operations by 40%. Professional, reliable, and always delivers on time.",
      avatar: "ST",
      color: "bg-pink-500"
    },
    {
      name: "David Chen",
      role: "Startup Founder",
      content: "From concept to launch in record time. Their mobile app solution exceeded all our expectations.",
      avatar: "DC",
      color: "bg-blue-500"
    }
  ]

  const pages = [
    {
      title: "About Us",
      image: "about-us",
      bgImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop"
    },
    {
      title: "Blog Post",
      image: "blog-post",
      bgImage: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&h=600&fit=crop"
    },
    {
      title: "Pricing Page",
      image: "pricing",
      bgImage: "https://images.unsplash.com/photo-1557683316-973673baf926?w=800&h=600&fit=crop"
    }
  ]

  const services = [
    {
      icon: "🌐",
      title: "Website Development",
      description: "Custom websites built with modern technologies. Responsive, fast, and SEO-optimized solutions for your business.",
      color: "from-blue-500 to-cyan-500",
      features: ["React & Next.js", "WordPress", "E-commerce", "Custom CMS"]
    },
    {
      icon: "⚙️",
      title: "ERP Systems",
      description: "Enterprise resource planning solutions to streamline your business operations and increase efficiency.",
      color: "from-purple-500 to-pink-500",
      features: ["Inventory Management", "Sales & CRM", "Accounting", "Reporting"]
    },
    {
      icon: "📱",
      title: "Mobile Apps",
      description: "Native and cross-platform mobile applications for iOS and Android with seamless user experience.",
      color: "from-orange-500 to-red-500",
      features: ["iOS & Android", "React Native", "Flutter", "Progressive Web Apps"]
    },
    {
      icon: "🎨",
      title: "UI/UX Design",
      description: "Beautiful and intuitive designs that engage users and deliver exceptional digital experiences.",
      color: "from-green-500 to-teal-500",
      features: ["User Research", "Wireframing", "Prototyping", "Brand Identity"]
    },
    {
      icon: "☁️",
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and deployment services for reliable and secure applications.",
      color: "from-indigo-500 to-blue-500",
      features: ["AWS & Azure", "DevOps", "Hosting", "Migration"]
    },
    {
      icon: "🔧",
      title: "Maintenance & Support",
      description: "Ongoing technical support and maintenance to keep your systems running smoothly 24/7.",
      color: "from-pink-500 to-rose-500",
      features: ["24/7 Support", "Bug Fixes", "Updates", "Monitoring"]
    }
  ]

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white ">
      {/* Hero Section - Material Design Inspired */}
      <section
        className="relative overflow-hidden text-white py-12 md:py-70 bg-cover bg-right"
        style={{ backgroundImage: "url('/homebg.jfif')" }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        
        <div className="container mx-auto relative z-10 flex flex-col items-center text-center px-6 max-w-5xl">
          <h4 className="tracking-[0.25em] text-xl md:text-3xl font-bold flex items-center justify-center gap-1 mb-2 opacity-0 animate-fadeInUp">
            Navoda Lakshika
            <span className="relative -top-3 -ml-2 tracking-[0.0em] bg-yellow-500 text-white text-[10px] font-semibold px-1 py-0 rounded-md animate-bounce">
              PRO
            </span>
          </h4>

          <p className="mt-3 text-sm md:text-base tracking-[0.2em] opacity-0 animate-fadeInUp animation-delay-200 max-w-2xl whitespace-nowrap text-left -ml-16">
            We Build Professional Websites That Grow Your Business
          </p>

          <div className="mt-6 flex flex-col md:flex-row gap-3 opacity-0 animate-fadeInUp animation-delay-400">
            <a
              href="/contact"
              className="bg-transparent border-2 border-white text-white font-bold px-5 py-2 text-sm rounded-lg hover:bg-white hover:text-black transition transform hover:scale-105"
            >
              Get Started
            </a>
            <a
              href="/portfolio"
              className="bg-transparent border-2 border-white text-white font-bold px-5 py-2 text-sm rounded-lg hover:bg-white hover:text-black transition transform hover:scale-105"
            >
              View Portfolio
            </a>
          </div>
        </div>
      </section>

      {/* Features Grid Section */}
      <section className="py-12 bg-[#f8fdfc]">
        <div className="relative top-[-80px] left-1/2 transform -translate-x-1/2
          bg-gradient-to-br bg-white rounded
          w-[1450px] h-[800px] p-10 overflow-hidden
        ">
          <div className="container mx-auto px-4">
            {/* Section Header */}
            <div className="text-center mb-30">
              <h2 className="text-3xl font-bold text-gray-900 mb-2 tracking-widest mt-10">
                Our Core Services
              </h2>
              <p className="text-base text-gray-600 max-w-2xl mx-auto">
                Comprehensive digital solutions designed to grow your business. From custom websites to enterprise systems, we deliver excellence.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-3 gap-6">
              {/* Web Development Card */}
              <div className="bg-white rounded-xl shadow-lg border border-[#d6eee9] p-6 hover:shadow-xl transition-all hover:-translate-y-2">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#e6f5f3] to-[#d6eee9] flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#599d9c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-[#599d9c] uppercase tracking-wider text-xs">WEB DEVELOPMENT</h3>
                    <h4 className="text-lg font-bold text-gray-900">Modern Websites</h4>
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Custom websites built with cutting-edge technologies. Responsive, fast, and optimized for conversions and user engagement.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-[#f0f9f8] text-[#3b8680] rounded-full text-xs border border-[#d6eee9]">Next.js</span>
                  <span className="px-2 py-1 bg-[#f0f9f8] text-[#3b8680] rounded-full text-xs border border-[#d6eee9]">React</span>
                  <span className="px-2 py-1 bg-[#f0f9f8] text-[#3b8680] rounded-full text-xs border border-[#d6eee9]">SEO</span>
                </div>
                <button className="text-[#16796f] text-sm font-medium hover:text-[#126157] flex items-center gap-2 transition-colors group">
                  <span>View Portfolio</span>
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </button>
              </div>

              {/* ERP Systems Card */}
              <div className="bg-white rounded-xl shadow-lg border border-[#d6eee9] p-6 hover:shadow-xl transition-all hover:-translate-y-2">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#e6f5f3] to-[#d6eee9] flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#16796f]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-[#16796f] uppercase tracking-wider text-xs">ERP SYSTEMS</h3>
                    <h4 className="text-lg font-bold text-gray-900">Business Automation</h4>
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Streamline your business operations with custom ERP solutions. Inventory, sales, accounting, and reporting in one integrated platform.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-[#f0f9f8] text-[#3b8680] rounded-full text-xs border border-[#d6eee9]">Inventory</span>
                  <span className="px-2 py-1 bg-[#f0f9f8] text-[#3b8680] rounded-full text-xs border border-[#d6eee9]">CRM</span>
                  <span className="px-2 py-1 bg-[#f0f9f8] text-[#3b8680] rounded-full text-xs border border-[#d6eee9]">Analytics</span>
                </div>
                <button className="text-[#16796f] text-sm font-medium hover:text-[#126157] flex items-center gap-2 transition-colors group">
                  <span>Learn More</span>
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </button>
              </div>

              {/* Mobile Apps Card */}
              <div className="bg-white rounded-xl shadow-lg border border-[#d6eee9] p-6 hover:shadow-xl transition-all hover:-translate-y-2">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#e6f5f3] to-[#d6eee9] flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#3b8680]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-[#3b8680] uppercase tracking-wider text-xs">MOBILE APPS</h3>
                    <h4 className="text-lg font-bold text-gray-900">iOS & Android</h4>
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Native and cross-platform mobile applications with seamless user experience. Reach your customers wherever they are.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-[#f0f9f8] text-[#3b8680] rounded-full text-xs border border-[#d6eee9]">iOS</span>
                  <span className="px-2 py-1 bg-[#f0f9f8] text-[#3b8680] rounded-full text-xs border border-[#d6eee9]">Android</span>
                  <span className="px-2 py-1 bg-[#f0f9f8] text-[#3b8680] rounded-full text-xs border border-[#d6eee9]">PWA</span>
                </div>
                <button className="text-[#16796f] text-sm font-medium hover:text-[#126157] flex items-center gap-2 transition-colors group">
                  <span>View Apps</span>
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </button>
              </div>
            </div>

            {/* CTA Section */}
            <div className="mt-10 text-center">
              <button className="bg-gradient-to-r from-[#599d9c] to-[#16796f] text-white px-6 py-3 text-sm rounded-lg font-medium hover:shadow-xl transition-all hover:scale-105 group">
                <span className="flex items-center gap-2">
                  GET FREE CONSULTATION
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </span>
              </button>
              <p className="text-gray-500 text-xs mt-3">Transform your business with our digital solutions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Content Areas Section */}
      <section className="relative top-[-150px] py-16 bg-[#f8fdfc] overflow-hidden ">
        <div className="relative  left-1/2 transform -translate-x-1/2
              bg-gradient-to-br bg-white
              w-[1450px] h-[650px] p-10 overflow-hidden
            ">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="flex items-center justify-between gap-12">
              {/* Left Content */}
              <div className="w-1/2 max-w-lg">
                <h2 className="text-4xl font-bold text-gray-900 mb-3">
                  Custom Solutions
                </h2>
                <p className="text-gray-400 uppercase tracking-wider text-xs mb-6">
                  TAILORED TO YOUR BUSINESS NEEDS
                </p>
                
                <p className="text-gray-500 text-base leading-relaxed">
                  Whether you need complex dashboards, real-time analytics, customer portals, or integrated systems, we've got you covered. We understand different business requirements and deliver custom solutions that work perfectly for your specific use cases. Beautiful interfaces combined with powerful functionality.
                </p>
              </div>

              {/* Right Mockups */}
              <div className="w-1/2 relative h-[500px]">
                {/* Tablet/iPad Mockup */}
                <div className="absolute right-0 top-0 z-10 bg-white rounded-2xl shadow-2xl border-[6px] border-gray-800 w-[380px] h-[500px] overflow-hidden">
                  {/* Tablet Screen Content - Comments Section */}
                  <div className="bg-gray-50 h-full p-4 overflow-hidden">
                    <div className="bg-white rounded-lg shadow-sm h-full p-3">
                      <div className="flex items-center justify-between mb-3 pb-2 border-b">
                        <h3 className="text-xs font-semibold text-gray-900">10 Comments</h3>
                      </div>
                      
                      {/* Comment Items */}
                      <div className="space-y-3">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="flex gap-2 pb-3 border-b border-gray-100">
                            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex-shrink-0"></div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-semibold text-xs text-gray-900">Tina Andrew</span>
                                <span className="text-[10px] text-gray-400">• 2 days ago</span>
                              </div>
                              <p className="text-[10px] text-gray-600 leading-relaxed mb-1">
                                This is an excellent article about Material Kit. I really enjoyed reading.
                              </p>
                              <div className="flex items-center gap-3 text-[10px]">
                                <button className="text-red-500 flex items-center gap-1">
                                  <span>❤</span> <span>{i * 3}</span>
                                </button>
                                <button className="text-gray-400">Reply</button>
                              </div>
                            </div>
                            {i === 2 && (
                              <button className="px-2 py-1 bg-purple-600 text-white text-[10px] rounded flex-shrink-0">
                                Reply
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {/* Home Button */}
                  <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gray-800 rounded-full"></div>
                </div>

                {/* Floating Shopping Cart Table */}
                <div className="absolute top-24 -left-16 z-20 bg-white rounded-xl shadow-2xl p-4 w-[320px] transform -rotate-3">
                  <div className="text-xs font-semibold text-gray-900 mb-3">Shopping Cart Table</div>
                  
                  <div className="space-y-3">
                    {/* Product 1 */}
                    <div className="flex items-center gap-3 pb-2 border-b">
                      <div className="w-10 h-10 bg-red-500 rounded flex-shrink-0"></div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-xs">Spring Jacket</div>
                        <div className="flex items-center gap-3 text-[10px] text-gray-500 mt-1">
                          <span>Qty: <span className="text-gray-900">1</span></span>
                          <span>€ 549</span>
                        </div>
                      </div>
                      <div className="w-16 h-1.5 bg-cyan-400 rounded-full"></div>
                      <span className="text-xs font-medium">€ 549</span>
                    </div>

                    {/* Product 2 */}
                    <div className="flex items-center gap-3 pb-2 border-b">
                      <div className="w-10 h-10 bg-purple-900 rounded flex-shrink-0"></div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-xs">Short Pants</div>
                        <div className="flex items-center gap-3 text-[10px] text-gray-500 mt-1">
                          <span>Qty: <span className="text-gray-900">3</span></span>
                          <span>€ 1,699</span>
                        </div>
                      </div>
                      <div className="w-16 h-1.5 bg-cyan-400 rounded-full"></div>
                      <span className="text-xs font-medium">€ 1,699</span>
                    </div>

                    {/* Product 3 */}
                    <div className="flex items-center gap-3 pb-2 border-b">
                      <div className="w-10 h-10 rounded flex-shrink-0 overflow-hidden">
                        <div className="w-full h-full bg-gradient-to-br from-purple-400 to-pink-500"></div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-xs">Pencil Skirt</div>
                        <div className="flex items-center gap-3 text-[10px] text-gray-500 mt-1">
                          <span>Qty: <span className="text-gray-900">1</span></span>
                          <span>€ 799</span>
                        </div>
                      </div>
                      <div className="w-16 h-1.5 bg-cyan-400 rounded-full"></div>
                      <span className="text-xs font-medium">€ 799</span>
                    </div>

                    {/* Total */}
                    <div className="flex items-center justify-between pt-2">
                      <span className="font-semibold text-xs">Total</span>
                      <span className="font-bold text-base">€3,346</span>
                      <button className="px-4 py-1.5 bg-cyan-400 text-white text-xs rounded-full font-medium">
                        Complete
                      </button>
                    </div>
                  </div>
                </div>

                {/* Floating Typography Panel */}
                <div className="absolute top-16 -left-6 z-0 bg-white rounded-lg shadow-xl p-3 w-24 transform rotate-6">
                  <div className="text-[10px] font-semibold mb-2">Typography</div>
                  <div className="space-y-1.5">
                    <div className="h-1.5 bg-gray-200 rounded"></div>
                    <div className="h-1.5 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-1.5 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>

                {/* Email Subtitle Card */}
                <div className="absolute bottom-6 right-4 z-5 bg-white rounded-lg shadow-xl p-3 w-36 transform rotate-2">
                  <div className="text-[10px] font-semibold text-gray-900 mb-1">Email subtitle</div>
                  <div className="text-[9px] text-gray-500 leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative top-[-250px] py-16 bg-[#f8fdfc] overflow-hidden">
        <div className="relative left-1/2 transform -translate-x-1/2
          bg-gradient-to-br bg-white
          w-[1450px] h-[650px] p-10 overflow-hidden
        ">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="flex flex-col">
              {/* Header Section */}
              <div className="text-left mb-12">
                <p className="text-gray-400 uppercase tracking-wider text-xs mb-2">
                  CUSTOMER TESTIMONIALS
                </p>
                <h2 className="text-4xl font-bold text-gray-900 mb-3">
                  Loved by Businesses
                </h2>
                <p className="text-gray-500 text-base max-w-2xl">
                  See what our clients say about Navoda Lakshika's solutions
                </p>
              </div>
              
              {/* Testimonials Grid - 3 Columns */}
              <div className="grid grid-cols-3 gap-6">
                {testimonials.map((testimonial, index) => (
                  <div 
                    key={index} 
                    className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
                  >
                    {/* Avatar and Info */}
                    <div className="flex items-center gap-3 mb-5">
                      <div className={`${testimonial.color} w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm`}>
                        {testimonial.avatar}
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 text-sm">{testimonial.name}</div>
                        <div className="text-gray-400 text-xs tracking-wide uppercase">{testimonial.role}</div>
                      </div>
                    </div>
                    
                    {/* Stars Rating */}
                    <div className="flex mb-4">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-yellow-400 text-xs mr-1">★</span>
                      ))}
                    </div>
                    
                    {/* Testimonial Content */}
                    <div className="relative">
                      <p className="text-gray-600 text-sm leading-relaxed mb-3 italic">
                        "{testimonial.content}"
                      </p>
                    </div>
                    
                    {/* Decorative Elements */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                      <span className="text-[10px] text-gray-400">Verified Client</span>
                      <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full"></div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Additional Info Below Grid */}
              <div className="mt-12 pt-8 border-t border-gray-100">
                <div className="flex items-center gap-8">
                  <div className="text-left">
                    <div className="text-3xl font-bold text-gray-900">4.9/5.0</div>
                    <div className="text-gray-400 text-xs uppercase tracking-wider mt-1">Average Rating</div>
                  </div>
                  <div className="h-8 w-px bg-gray-200"></div>
                  <div className="text-left">
                    <div className="text-3xl font-bold text-gray-900">500+</div>
                    <div className="text-gray-400 text-xs uppercase tracking-wider mt-1">Happy Clients</div>
                  </div>
                  <div className="h-8 w-px bg-gray-200"></div>
                  <div className="text-left">
                    <div className="text-3xl font-bold text-gray-900">98%</div>
                    <div className="text-gray-400 text-xs uppercase tracking-wider mt-1">Would Recommend</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="relative top-[-250px] py-16 bg-[#f8fdfc] overflow-hidden">
        <div className="relative left-1/2 transform -translate-x-1/2 bg-white w-[1450px] h-[650px] p-10 overflow-hidden">
          <div className="flex items-center gap-12 h-full">
            {/* Left Side - Laptop with UI Components */}
            <div className="w-[48%] relative flex items-center justify-center">
              {/* Laptop Container */}
              <div className="relative scale-75">
                {/* Laptop Screen */}
                <div className="relative bg-black rounded-t-2xl p-2 shadow-2xl">
                  <div className="bg-gray-900 rounded-lg overflow-hidden w-[600px] h-[380px] relative">
                    {/* UI Components floating on screen */}
                    
                    {/* Red Card - Top Right */}
                    <div className="absolute top-6 right-6 w-36 bg-gradient-to-br from-red-500 to-pink-600 rounded-xl shadow-lg p-4 text-white z-20">
                      <div className="flex items-center gap-1 mb-2">
                        <div className="w-6 h-6 bg-white/20 rounded-full"></div>
                        <span className="text-[10px] font-semibold">The Next Web</span>
                      </div>
                      <h3 className="text-xs font-bold mb-1">"Focus on Your Employees"</h3>
                      <p className="text-[9px] opacity-90 mb-2">Elevate the passion of the whole</p>
                      <button className="bg-white text-red-500 px-3 py-1 rounded-full text-[9px] font-semibold">
                        READ MORE
                      </button>
                    </div>

                    {/* Newsletter Card - Top Center */}
                    <div className="absolute top-8 left-[45%] transform -translate-x-1/2 w-40 bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl shadow-lg p-3 z-10">
                      <h3 className="text-white text-sm font-bold mb-2">Newsletter</h3>
                      <p className="text-gray-400 text-[9px] mb-2">Join our weekly mailing list!</p>
                      <div className="flex gap-1">
                        <input 
                          type="text" 
                          placeholder="Your Email" 
                          className="flex-1 px-2 py-1 rounded bg-gray-600 text-white text-[9px] placeholder-gray-400"
                        />
                        <button className="bg-purple-600 text-white px-2 py-1 rounded text-[8px] font-semibold">
                          SUB
                        </button>
                      </div>
                    </div>

                    {/* Shopping Cart Items - Left Side */}
                    <div className="absolute top-24 left-6 w-48 bg-white rounded-xl shadow-lg p-3 z-30">
                      <div className="space-y-2">
                        {/* Item 1 */}
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-red-500 rounded"></div>
                          <div className="flex-1">
                            <div className="text-[10px] font-semibold text-gray-800">Spring Jacket</div>
                            <div className="flex items-center justify-between">
                              <span className="text-[9px] text-gray-500">Men</span>
                              <span className="text-[9px] text-cyan-500 font-semibold">€1,229</span>
                            </div>
                          </div>
                          <div className="text-[9px] text-gray-400">x1</div>
                        </div>

                        {/* Item 2 */}
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-purple-700 rounded"></div>
                          <div className="flex-1">
                            <div className="text-[10px] font-semibold text-gray-800">Short Pants</div>
                            <div className="flex items-center justify-between">
                              <span className="text-[9px] text-gray-500">Men</span>
                              <span className="text-[9px] text-cyan-500 font-semibold">€1,069</span>
                            </div>
                          </div>
                          <div className="text-[9px] text-gray-400">x2</div>
                        </div>

                        {/* Item 3 */}
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-pink-300 to-purple-300 rounded"></div>
                          <div className="flex-1">
                            <div className="text-[10px] font-semibold text-gray-800">Perfect Skirt</div>
                            <div className="flex items-center justify-between">
                              <span className="text-[9px] text-gray-500">Men</span>
                              <span className="text-[9px] text-cyan-500 font-semibold">€879</span>
                            </div>
                          </div>
                          <div className="text-[9px] text-gray-400">x1</div>
                        </div>

                        {/* Total */}
                        <div className="pt-2 border-t border-gray-200 flex justify-between items-center">
                          <span className="text-[10px] font-bold text-gray-800">Total</span>
                          <span className="text-sm font-bold text-gray-900">€2,368</span>
                        </div>
                        <button className="w-full bg-cyan-500 text-white py-1.5 rounded text-[9px] font-semibold">
                          COMPLETE PURCHASE
                        </button>
                      </div>
                    </div>

                    {/* Cyan Card - Top Right Corner */}
                    <div className="absolute top-24 right-8 w-40 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl shadow-lg p-3 text-white z-20">
                      <div className="flex items-center gap-1 mb-1">
                        <div className="w-8 h-8 bg-white/30 rounded-full flex items-center justify-center">
                          <span className="text-lg">📱</span>
                        </div>
                      </div>
                      <h3 className="text-[10px] font-bold mb-1">"You Don't Have to Sacrifice Joy to Build a Fabulous Business and Life"</h3>
                      <p className="text-[8px] opacity-90">Get tips for living.</p>
                    </div>

                    {/* Bottom Newsletter Form */}
                    <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 w-72 bg-white rounded-xl shadow-lg p-4 z-30">
                      <h3 className="text-sm font-bold text-gray-900 mb-1">Be the first to see the news!</h3>
                      <p className="text-gray-500 text-[9px] mb-2">Your company may not be in the software business.</p>
                      <div className="flex gap-2 mb-1">
                        <input 
                          type="email" 
                          placeholder="Your Email" 
                          className="flex-1 px-2 py-1.5 rounded border border-gray-200 text-[10px]"
                        />
                        <button className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-4 py-1.5 rounded text-[10px] font-semibold">
                          SUBSCRIBE
                        </button>
                      </div>
                      <div className="flex items-center gap-1">
                        <input type="checkbox" className="w-3 h-3" />
                        <label className="text-[8px] text-gray-500">I agree to receive communications</label>
                      </div>
                    </div>

                    {/* Orange Report Card - Bottom Left */}
                    <div className="absolute bottom-6 left-6 bg-gradient-to-r from-orange-500 to-red-500 rounded-full px-4 py-2 shadow-lg flex items-center gap-2 z-20">
                      <div className="w-6 h-6 bg-white/30 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm">📊</span>
                      </div>
                      <div className="text-white">
                        <span className="font-bold text-[10px]">REPORT</span>
                        <span className="text-[9px] ml-1">-20$</span>
                      </div>
                    </div>

                    {/* Social Icons Bar - Bottom */}
                    <div className="absolute bottom-18 right-24 bg-white rounded-full shadow-lg px-5 py-2 flex items-center gap-4 z-20">
                      <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-blue-600 text-[10px]">f</div>
                      <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-red-600 text-[10px]">G+</div>
                      <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-pink-600 text-[10px]">📷</div>
                    </div>

                    {/* Icons Bar - Bottom Right */}
                    <div className="absolute bottom-6 right-6 bg-cyan-500 rounded-full px-5 py-2 shadow-lg flex items-center gap-4 z-20">
                      <span className="text-white font-bold text-[10px]">ICONS</span>
                      <div className="flex gap-3">
                        <div className="w-5 h-5 bg-white/30 rounded flex items-center justify-center text-white text-[9px]">✉️</div>
                        <div className="w-5 h-5 bg-white/30 rounded flex items-center justify-center text-white text-[9px]">💬</div>
                        <div className="w-5 h-5 bg-white/30 rounded flex items-center justify-center text-white text-[9px]">⚙️</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Laptop Base */}
                <div className="relative h-4 bg-gradient-to-b from-gray-300 to-gray-400 rounded-b-2xl">
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-1 bg-gray-500 rounded-full"></div>
                </div>
                
                {/* MacBook Text */}
                <div className="text-center mt-2">
                  <span className="text-gray-400 text-xs">MacBook</span>
                </div>
              </div>
            </div>

            {/* Right Side - Text Content */}
            <div className="w-[52%] pl-8">
              <h2 className="text-5xl font-bold text-gray-900 mb-4 leading-tight">
                Why Choose Us
              </h2>
              <p className="text-gray-400 text-xs uppercase tracking-widest mb-6">
                EXCELLENCE IN DIGITAL SOLUTIONS
              </p>
              <p className="text-gray-600 text-base leading-relaxed">
                We combine technical expertise with creative design to deliver exceptional digital products. Every project receives our full attention, from initial consultation to final deployment and ongoing support. Your success is our priority.
              </p>
            </div>
          </div>

          {/* Activate Windows Watermark */}
          <div className="absolute bottom-4 right-4 text-right opacity-30">
            <div className="text-lg font-light text-gray-500">Activate Windows</div>
            <div className="text-[10px] text-gray-400">Go to Settings to activate Windows.</div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="relative top-[-250px] py-16 bg-[#f8fdfc] overflow-hidden">
        <div className="relative left-1/2 transform -translate-x-1/2 bg-gradient-to-b from-gray-800 to-gray-900 w-[1450px] h-[650px] p-10 overflow-hidden flex flex-col">
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-white mb-4">
              Our Project Portfolio
            </h2>
            <p className="text-gray-400 text-sm max-w-3xl mx-auto leading-relaxed">
              Explore some of our successful projects. From corporate websites to complex enterprise systems, we deliver quality solutions that drive business growth. Let our work inspire your next digital transformation!
            </p>
          </div>

          {/* Pages Grid */}
          <div className="grid grid-cols-3 gap-6 flex-1">
            {/* About Us Page */}
            <div className="text-center">
              <h3 className="text-xl font-bold text-white mb-4">Corporate Website</h3>
              <div className="relative group cursor-pointer">
                <div className="relative overflow-hidden rounded-lg shadow-xl transform transition-all duration-300 hover:scale-105">
                  <div className="bg-white">
                    {/* Header */}
                    <div className="relative h-24 bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 overflow-hidden">
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-4 left-4 w-16 h-16 border-2 border-white transform rotate-45"></div>
                        <div className="absolute top-8 right-8 w-12 h-12 border-2 border-white transform rotate-12"></div>
                      </div>
                      <div className="relative z-10 flex items-center justify-center h-full">
                        <h4 className="text-lg font-bold text-white">Corporate Website</h4>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="p-4 bg-gray-50">
                      <p className="text-gray-600 text-[9px] leading-relaxed mb-3">
                        Modern corporate website with CMS integration and responsive design.
                      </p>
                      
                      <div className="mb-3">
                        <h5 className="text-xs font-bold text-gray-900 mb-2">TechStart Inc.</h5>
                        <p className="text-gray-600 text-[8px] leading-relaxed">
                          Complete website redesign with e-commerce integration.
                        </p>
                      </div>
                      
                      {/* Team Members */}
                      <div className="grid grid-cols-4 gap-2 mt-3">
                        <div className="text-center">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 mx-auto mb-1"></div>
                          <p className="text-[7px] text-gray-700 font-semibold">Web Team</p>
                        </div>
                        <div className="text-center">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 mx-auto mb-1"></div>
                          <p className="text-[7px] text-gray-700 font-semibold">Design Team</p>
                        </div>
                        <div className="text-center">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 mx-auto mb-1"></div>
                          <p className="text-[7px] text-gray-700 font-semibold">SEO Team</p>
                        </div>
                        <div className="text-center">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-red-500 mx-auto mb-1"></div>
                          <p className="text-[7px] text-gray-700 font-semibold">QA Team</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Blog Post Page */}
            <div className="text-center">
              <h3 className="text-xl font-bold text-white mb-4">Mobile Application</h3>
              <div className="relative group cursor-pointer">
                <div className="relative overflow-hidden rounded-lg shadow-xl transform transition-all duration-300 hover:scale-105">
                  <div className="bg-white">
                    {/* Hero Image */}
                    <div className="relative h-24 bg-gradient-to-br from-green-600 via-teal-600 to-blue-600 overflow-hidden">
                      <div className="absolute inset-0 bg-black/30"></div>
                      <div className="absolute inset-0 flex items-center justify-center text-center px-4">
                        <div>
                          <h4 className="text-sm font-bold text-white mb-1">Food Delivery App</h4>
                          <p className="text-white/90 text-[8px] mb-1">iOS & Android cross-platform solution.</p>
                          <button className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-3 py-0.5 rounded-full text-[8px] font-semibold">
                            VIEW DETAILS
                          </button>
                        </div>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="p-4 bg-white">
                      <div className="mb-3">
                        <h5 className="text-[10px] font-bold text-gray-900 mb-1">React Native Development</h5>
                        <p className="text-gray-600 text-[8px] leading-relaxed mb-2">
                          Complete food delivery application with real-time tracking.
                        </p>
                        <p className="text-gray-600 text-[8px] leading-relaxed">
                          GPS integration, payment gateway, and admin dashboard.
                        </p>
                      </div>
                      
                      <div className="bg-gray-100 p-2 rounded border-l-2 border-pink-500">
                        <p className="text-gray-700 text-[8px] italic">
                          "Increased customer orders by 300% in first month."
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Pricing Page */}
            <div className="text-center">
              <h3 className="text-xl font-bold text-white mb-4">ERP System</h3>
              <div className="relative group cursor-pointer">
                <div className="relative overflow-hidden rounded-lg shadow-xl transform transition-all duration-300 hover:scale-105">
                  <div className="bg-white">
                    {/* Header */}
                    <div className="relative h-24 bg-gradient-to-br from-purple-900 via-pink-800 to-red-700 overflow-hidden">
                      <div className="relative z-10 flex items-center justify-center h-full text-center px-3">
                        <div>
                          <h4 className="text-sm font-bold text-white mb-1">Manufacturing ERP</h4>
                          <p className="text-white/90 text-[8px]">
                            Complete business automation for manufacturing company.
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Module Cards */}
                    <div className="p-3 bg-gray-50">
                      <div className="grid grid-cols-3 gap-2">
                        {/* Inventory Module */}
                        <div className="bg-white rounded-lg p-2 shadow border border-gray-200">
                          <div className="text-center">
                            <h6 className="text-[8px] font-bold text-gray-500 mb-1">INVENTORY</h6>
                            <div className="text-lg font-bold text-gray-900 mb-1">
                              100%
                            </div>
                            <div className="space-y-0.5 mb-2">
                              <p className="text-[7px] text-gray-600">✓ Stock Control</p>
                              <p className="text-[7px] text-gray-600">✓ Reports</p>
                              <p className="text-[7px] text-gray-600">✓ Alerts</p>
                            </div>
                            <button className="w-full bg-gray-200 text-gray-700 py-1 rounded-full text-[8px] font-semibold">
                              VIEW
                            </button>
                          </div>
                        </div>

                        {/* Sales Module */}
                        <div className="bg-gradient-to-br from-pink-500 to-rose-600 rounded-lg p-2 shadow-lg transform scale-105">
                          <div className="text-center">
                            <h6 className="text-[8px] font-bold text-white/90 mb-1">SALES CRM</h6>
                            <div className="text-lg font-bold text-white mb-1">
                              95%
                            </div>
                            <div className="space-y-0.5 mb-2">
                              <p className="text-[7px] text-white/90">✓ Lead Mgmt</p>
                              <p className="text-[7px] text-white/90">✓ Pipeline</p>
                              <p className="text-[7px] text-white/90">✓ Analytics</p>
                            </div>
                            <button className="w-full bg-white text-pink-600 py-1 rounded-full text-[8px] font-semibold">
                              VIEW
                            </button>
                          </div>
                        </div>

                        {/* Accounting Module */}
                        <div className="bg-white rounded-lg p-2 shadow border border-gray-200">
                          <div className="text-center">
                            <h6 className="text-[8px] font-bold text-gray-500 mb-1">ACCOUNTING</h6>
                            <div className="text-lg font-bold text-gray-900 mb-1">
                              90%
                            </div>
                            <div className="space-y-0.5 mb-2">
                              <p className="text-[7px] text-gray-600">✓ Invoicing</p>
                              <p className="text-[7px] text-gray-600">✓ Payroll</p>
                              <p className="text-[7px] text-gray-600">✓ Reports</p>
                            </div>
                            <button className="w-full bg-gray-200 text-gray-700 py-1 rounded-full text-[8px] font-semibold">
                              VIEW
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Activate Windows Watermark */}
          <div className="absolute bottom-4 right-4 text-right opacity-30">
            <div className="text-lg font-light text-white/60">Activate Windows</div>
            <div className="text-[10px] text-white/40">Go to Settings to activate Windows.</div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative top-[-250px] py-16 bg-[#f8fdfc] overflow-hidden">
        <div className="relative left-1/2 transform -translate-x-1/2 bg-gradient-to-br from-gray-50 to-white w-[1450px] h-[650px] p-10 overflow-hidden">
          {/* Header */}
          <div className="text-center mb-10">
            <p className="text-cyan-500 uppercase tracking-wider text-xs font-semibold mb-2">
              COMPREHENSIVE SOLUTIONS
            </p>
            <h2 className="text-4xl font-bold text-gray-900 mb-3">
              What We Deliver
            </h2>
            <p className="text-gray-600 text-base max-w-2xl mx-auto">
              End-to-end digital solutions that transform businesses. Our expertise spans across web, mobile, enterprise systems, and cloud technologies.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div 
                key={index}
                className="group relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer overflow-hidden"
              >
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    {service.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-500 group-hover:to-blue-500 transition-all duration-300">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color}`}></div>
                        <span className="text-xs text-gray-500">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Learn More Button */}
                  <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className={`text-xs font-semibold bg-gradient-to-r ${service.color} text-white px-4 py-2 rounded-full hover:shadow-lg transition-shadow duration-300`}>
                      Learn More →
                    </button>
                  </div>
                </div>

                {/* Decorative Element */}
                <div className={`absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br ${service.color} rounded-full opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-500`}></div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-8">
            <p className="text-gray-500 text-sm mb-3">
              Need a custom solution? We're here to help!
            </p>
            <button className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-3 rounded-full font-semibold text-sm hover:shadow-xl hover:scale-105 transition-all duration-300">
              Get a Free Consultation
            </button>
          </div>

          {/* Activate Windows Watermark */}
          <div className="absolute bottom-4 right-4 text-right opacity-30">
            <div className="text-lg font-light text-gray-500">Activate Windows</div>
            <div className="text-[10px] text-gray-400">Go to Settings to activate Windows.</div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-linear-to-br from-gray-900 to-gray-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full mb-8">
              <Sparkles size={20} />
              <span className="font-medium">Transform Your Business Today</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Ready to Elevate Your Digital Presence?
            </h2>
            
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
              Join hundreds of satisfied clients who've transformed their businesses with our solutions. Let's build something amazing together.
            </p>
            
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
              <Link 
                href="/contact" 
                className="group bg-linear-to-r from-purple-500 to-pink-500 text-white px-10 py-5 rounded-xl font-bold text-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 inline-flex items-center justify-center gap-3 shadow-lg"
              >
                <span>Get Free Consultation</span>
                <ArrowRight className="group-hover:translate-x-2 transition-transform" size={24} />
              </Link>
              
              <Link 
                href="/portfolio" 
                className="bg-transparent border-2 border-white/30 px-10 py-5 rounded-xl font-bold text-xl hover:bg-white/10 hover:border-white transition-all duration-300"
              >
                View Our Portfolio
              </Link>
            </div>
            
            <div className="mt-12 pt-8 border-t border-white/20">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-2xl font-bold mb-2">500+</div>
                  <div className="text-gray-400">Projects Delivered</div>
                </div>
                <div>
                  <div className="text-2xl font-bold mb-2">98%</div>
                  <div className="text-gray-400">Client Satisfaction</div>
                </div>
                <div>
                  <div className="text-2xl font-bold mb-2">24/7</div>
                  <div className="text-gray-400">Support Available</div>
                </div>
                <div>
                  <div className="text-2xl font-bold mb-2">5 Years</div>
                  <div className="text-gray-400">Industry Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
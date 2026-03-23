/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Menu, 
  X, 
  ChevronRight, 
  Star, 
  CheckCircle2, 
  MessageCircle,
  Stethoscope,
  ShieldCheck,
  Users,
  Calendar,
  ArrowRight
} from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Show popup on load if not closed before
    const hasSeenPopup = localStorage.getItem('hasSeenPopup');
    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        setShowPopup(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closePopup = () => {
    setShowPopup(false);
    localStorage.setItem('hasSeenPopup', 'true');
  };

  const services = [
    {
      title: "Root Canal",
      description: "Painless and advanced RCT procedures to save your natural teeth.",
      icon: <Stethoscope className="w-8 h-8 text-teal-500" />
    },
    {
      title: "Implants",
      description: "Permanent and natural-looking tooth replacement solutions.",
      icon: <ShieldCheck className="w-8 h-8 text-teal-500" />
    },
    {
      title: "Braces & Aligners",
      description: "Straighten your smile with invisible aligners or traditional braces.",
      icon: <Users className="w-8 h-8 text-teal-500" />
    },
    {
      title: "Teeth Whitening",
      description: "Professional whitening for a brighter, more confident smile.",
      icon: <CheckCircle2 className="w-8 h-8 text-teal-500" />
    },
    {
      title: "Smile Design",
      description: "Customized cosmetic treatments to enhance your facial aesthetics.",
      icon: <Star className="w-8 h-8 text-teal-500" />
    }
  ];

  const testimonials = [
    {
      name: "Rahul Sharma",
      rating: 5,
      text: "Best dental experience in Tilak Nagar. Dr. is very professional and the clinic is super clean.",
      date: "2 months ago"
    },
    {
      name: "Priya Verma",
      rating: 5,
      text: "Got my aligners from here. The results are amazing and the staff is very cooperative.",
      date: "1 month ago"
    },
    {
      name: "Amit Gupta",
      rating: 5,
      text: "Painless root canal treatment. Highly recommended for anyone looking for quality care.",
      date: "3 weeks ago"
    },
    {
      name: "Sonia Malhotra",
      rating: 5,
      text: "Very modern equipment and patient-friendly environment. 5 stars for sure!",
      date: "1 week ago"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Popup Overlay */}
      <AnimatePresence>
        {showPopup && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <button 
                onClick={closePopup}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="p-8">
                <div className="text-center mb-6">
                  <h2 className="text-3xl font-serif font-bold text-brand-dark mb-2">Get a Call Back</h2>
                  <p className="text-teal-600 font-medium">Caring for You, Always</p>
                </div>
                
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); closePopup(); }}>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Your Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Enter your name"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Phone Number</label>
                    <div className="flex">
                      <span className="inline-flex items-center px-4 rounded-l-xl border border-r-0 border-gray-200 bg-gray-50 text-gray-500">+91</span>
                      <input 
                        type="tel" 
                        required
                        placeholder="Mobile number"
                        className="w-full px-4 py-3 rounded-r-xl border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Select Location</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all bg-white">
                      <option>Tilak Nagar, New Delhi</option>
                      <option>Other / Consultation</option>
                    </select>
                  </div>
                  <button 
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-teal-600 to-brand-blue text-white font-bold rounded-xl shadow-lg hover:shadow-teal-200/50 transform hover:-translate-y-0.5 transition-all"
                  >
                    Request Call Back
                  </button>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Bar */}
      <div className="hidden lg:block bg-teal-700 text-white py-2">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Tilak Nagar, New Delhi</span>
            <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> Open Daily: 10:00 AM - 8:30 PM</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2"><Phone className="w-4 h-4" /> +91 98104 69666</span>
            <div className="flex gap-3">
              <a href="#" className="hover:text-teal-200"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="hover:text-teal-200"><i className="fab fa-instagram"></i></a>
            </div>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'glass-morphism py-3 shadow-lg' : 'bg-white py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">32</div>
            <div>
              <h1 className="text-xl font-bold text-brand-dark leading-tight">32 Pearls</h1>
              <p className="text-[10px] uppercase tracking-widest text-teal-600 font-bold">Dental Care Centre</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-sm font-semibold hover:text-teal-600 transition-colors">Home</a>
            <a href="#about" className="text-sm font-semibold hover:text-teal-600 transition-colors">About</a>
            <a href="#services" className="text-sm font-semibold hover:text-teal-600 transition-colors">Services</a>
            <a href="#testimonials" className="text-sm font-semibold hover:text-teal-600 transition-colors">Reviews</a>
            <a href="#contact" className="text-sm font-semibold hover:text-teal-600 transition-colors">Contact</a>
            <a href="#contact" className="px-6 py-2.5 bg-teal-600 text-white text-sm font-bold rounded-full hover:bg-teal-700 transition-all shadow-md">Book Now</a>
          </div>

          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-white border-t overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-4">
                <a href="#home" onClick={() => setIsMenuOpen(false)} className="font-semibold">Home</a>
                <a href="#about" onClick={() => setIsMenuOpen(false)} className="font-semibold">About</a>
                <a href="#services" onClick={() => setIsMenuOpen(false)} className="font-semibold">Services</a>
                <a href="#testimonials" onClick={() => setIsMenuOpen(false)} className="font-semibold">Reviews</a>
                <a href="#contact" onClick={() => setIsMenuOpen(false)} className="font-semibold">Contact</a>
                <a href="#contact" onClick={() => setIsMenuOpen(false)} className="w-full py-3 bg-teal-600 text-white text-center font-bold rounded-xl">Book Appointment</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-teal-50 rounded-l-[100px] hidden lg:block"></div>
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-100 text-teal-700 rounded-full text-sm font-bold mb-6">
              <Star className="w-4 h-4 fill-current" /> 5.0 Rated Clinic in Tilak Nagar
            </div>
            <h2 className="text-5xl lg:text-7xl font-serif font-bold text-brand-dark leading-tight mb-6">
              Your Smile, <br />
              <span className="text-gradient">Our Priority</span>
            </h2>
            <p className="text-lg text-gray-600 mb-10 max-w-lg leading-relaxed">
              Experience advanced dental care with modern technology. From routine checkups to complex implants, we ensure a painless and comfortable journey for your perfect smile.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="px-8 py-4 bg-teal-600 text-white font-bold rounded-2xl shadow-xl shadow-teal-200 hover:bg-teal-700 hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                Book Appointment <ArrowRight className="w-5 h-5" />
              </a>
              <a href="tel:+919810469666" className="px-8 py-4 bg-white text-brand-dark border-2 border-gray-100 font-bold rounded-2xl hover:border-teal-200 hover:bg-teal-50 transition-all flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" /> Call Now
              </a>
            </div>
            
            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-gray-200 overflow-hidden">
                    <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex text-yellow-400 mb-1">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-sm font-bold text-brand-dark">55+ Happy Patients Reviews</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800" 
                alt="Modern Dental Clinic" 
                className="w-full h-[500px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 z-20 glass-morphism p-6 rounded-3xl shadow-xl max-w-[240px]">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 bg-teal-100 rounded-2xl flex items-center justify-center text-teal-600">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="font-bold text-brand-dark">Modern Technology</div>
              </div>
              <p className="text-xs text-gray-500">We use the latest digital X-rays and painless treatment methods.</p>
            </div>
            <div className="absolute -top-6 -right-6 z-0 w-64 h-64 bg-brand-blue/10 rounded-full blur-3xl"></div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400" alt="Clinic" className="rounded-3xl shadow-lg mt-8" referrerPolicy="no-referrer" />
                <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=400" alt="Dentist" className="rounded-3xl shadow-lg" referrerPolicy="no-referrer" />
              </div>
            </div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <h3 className="text-teal-600 font-bold tracking-widest uppercase text-sm mb-4">About Our Clinic</h3>
              <h2 className="text-4xl font-serif font-bold text-brand-dark mb-6 leading-tight">Expert Care for Your Family's Dental Health</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                At 32 Pearls Dental Care Centre, we combine years of experience with a passion for excellence. Our clinic is equipped with state-of-the-art facilities to provide comprehensive dental solutions under one roof.
              </p>
              
              <div className="space-y-4 mb-10">
                {[
                  "Highly Experienced & Qualified Dentists",
                  "Painless Treatment with Modern Equipment",
                  "Strict Sterilization & Hygiene Protocols",
                  "Patient-Friendly & Comfortable Environment"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center text-teal-600">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <span className="font-semibold text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              
              <a href="#contact" className="inline-flex items-center gap-2 text-teal-600 font-bold hover:gap-4 transition-all">
                Learn more about our team <ArrowRight className="w-5 h-5" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h3 className="text-teal-600 font-bold tracking-widest uppercase text-sm mb-4">Our Services</h3>
            <h2 className="text-4xl font-serif font-bold text-brand-dark mb-6">Comprehensive Dental Care</h2>
            <p className="text-gray-500">We offer a wide range of dental treatments tailored to your specific needs, ensuring the best results for your oral health.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 bg-white border border-gray-100 rounded-[32px] hover:shadow-2xl hover:shadow-teal-100/50 hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-brand-dark mb-4">{service.title}</h4>
                <p className="text-gray-500 mb-6 leading-relaxed">{service.description}</p>
                <a href="#contact" className="inline-flex items-center gap-2 text-sm font-bold text-teal-600 group-hover:gap-3 transition-all">
                  Book Consultation <ChevronRight className="w-4 h-4" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-brand-dark text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 bg-teal-500 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-20 right-10 w-64 h-64 bg-brand-blue rounded-full blur-[120px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <h3 className="text-teal-400 font-bold tracking-widest uppercase text-sm mb-4">Testimonials</h3>
              <h2 className="text-4xl font-serif font-bold mb-6">What Our Patients Say</h2>
              <p className="text-gray-400">Join over 5,000+ satisfied patients who trust us with their smiles. Here are some of our recent reviews from Google.</p>
            </div>
            <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
              <div className="text-4xl font-bold">5.0</div>
              <div>
                <div className="flex text-yellow-400 mb-1">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-xs text-gray-400 uppercase tracking-wider">55 Google Reviews</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="p-8 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-sm"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-teal-500/20 rounded-full flex items-center justify-center text-teal-400 font-bold">
                      {t.name[0]}
                    </div>
                    <div>
                      <h5 className="font-bold">{t.name}</h5>
                      <p className="text-xs text-gray-500">{t.date}</p>
                    </div>
                  </div>
                  <div className="flex text-yellow-400">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-current" />)}
                  </div>
                </div>
                <p className="text-gray-300 italic leading-relaxed">"{t.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-teal-600 font-bold tracking-widest uppercase text-sm mb-4">Contact Us</h3>
              <h2 className="text-4xl font-serif font-bold text-brand-dark mb-8">Visit Our Clinic</h2>
              
              <div className="space-y-8 mb-12">
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="font-bold text-brand-dark mb-1">Our Location</h5>
                    <p className="text-gray-500">17/9B, Basement, Mall Rd, Tilak Nagar,<br />New Delhi, Delhi 110018</p>
                  </div>
                </div>
                
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="font-bold text-brand-dark mb-1">Call Us</h5>
                    <a href="tel:+919810469666" className="text-gray-500 hover:text-teal-600 transition-colors">+91 98104 69666</a>
                  </div>
                </div>
                
                <div className="flex gap-6">
                  <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="font-bold text-brand-dark mb-1">Clinic Timings</h5>
                    <p className="text-gray-500">Open Daily: 10:00 AM - 8:30 PM</p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl overflow-hidden shadow-xl h-[300px] border border-gray-100">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.442845645548!2d77.0911!3d28.6464!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d046f6f6f6f6f%3A0x0!2zMjjCsDM4JzQ3LjAiTiA3N8KwMDUnMjguMCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-[40px] shadow-2xl shadow-teal-100/50 border border-gray-50"
            >
              <h4 className="text-2xl font-bold text-brand-dark mb-6">Book an Appointment</h4>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all" placeholder="+91 98XXX XXXXX" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Service Required</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all bg-white">
                    <option>General Checkup</option>
                    <option>Root Canal (RCT)</option>
                    <option>Dental Implants</option>
                    <option>Aligners / Braces</option>
                    <option>Teeth Whitening</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Date</label>
                  <input type="date" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Message (Optional)</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all" placeholder="Tell us about your concern..."></textarea>
                </div>
                <button className="w-full py-4 bg-teal-600 text-white font-bold rounded-xl shadow-lg hover:bg-teal-700 transform hover:-translate-y-1 transition-all">
                  Confirm Appointment
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-dark text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">32</div>
              <div>
                <h1 className="text-xl font-bold leading-tight">32 Pearls</h1>
                <p className="text-[10px] uppercase tracking-widest text-teal-400 font-bold">Dental Care Centre</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Providing premium dental care with a focus on patient comfort and advanced technology. Your smile is our priority.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-teal-600 transition-all"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-teal-600 transition-all"><i className="fab fa-instagram"></i></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-teal-600 transition-all"><i className="fab fa-twitter"></i></a>
            </div>
          </div>

          <div>
            <h5 className="text-lg font-bold mb-6">Quick Links</h5>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#home" className="hover:text-teal-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-teal-400 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-teal-400 transition-colors">Our Services</a></li>
              <li><a href="#testimonials" className="hover:text-teal-400 transition-colors">Patient Reviews</a></li>
              <li><a href="#contact" className="hover:text-teal-400 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-lg font-bold mb-6">Services</h5>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-teal-400 transition-colors">Root Canal Treatment</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Dental Implants</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Invisalign & Braces</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Teeth Whitening</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Full Mouth Rehab</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-lg font-bold mb-6">Newsletter</h5>
            <p className="text-gray-400 mb-4">Subscribe to get dental health tips and offers.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email" className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 outline-none focus:border-teal-500 w-full" />
              <button className="p-2 bg-teal-600 rounded-xl hover:bg-teal-700 transition-all"><ArrowRight className="w-5 h-5" /></button>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-500">
          <p>© 2026 32 Pearls Dental Care Centre. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* Floating Buttons */}
      <div className="fixed bottom-8 right-8 z-[60] flex flex-col gap-4">
        <motion.a 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          href="https://wa.me/919810469666" 
          target="_blank"
          className="w-14 h-14 bg-green-500 text-white rounded-full shadow-2xl flex items-center justify-center text-2xl"
        >
          <MessageCircle className="w-7 h-7" />
        </motion.a>
        <motion.a 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          href="tel:+919810469666" 
          className="w-14 h-14 bg-teal-600 text-white rounded-full shadow-2xl flex items-center justify-center md:hidden"
        >
          <Phone className="w-6 h-6" />
        </motion.a>
      </div>
    </div>
  );
}

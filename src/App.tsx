import { motion } from "framer-motion";
import { Dumbbell, Users, Zap, Clock, Shield, Award, Instagram, Facebook, Twitter, MessageCircle, Play, Star, Plus } from "lucide-react";
import { useState, useEffect, useCallback } from "react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-black/80 backdrop-blur-lg py-4" : "bg-transparent py-8"}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap className="text-brand-primary w-6 h-6 fill-brand-primary" />
          <span className="text-2xl font-display font-black tracking-tighter">FFL</span>
        </div>
        
        <div className="hidden md:flex items-center gap-10 text-sm font-medium text-white/70 tracking-wide">
          <a href="#about" className="hover:text-white transition-colors">About Us</a>
          <a href="#features" className="hover:text-white transition-colors">Services</a>
          <a href="#classes" className="hover:text-white transition-colors">Project</a>
          <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
        </div>

        <button className="px-8 py-3 bg-brand-primary text-white rounded-full text-sm font-bold hover:scale-105 transition-transform shadow-lg shadow-brand-primary/20">
          Free Trial
        </button>
      </div>
    </nav>
  );
};

const Hero = () => {
  const tags = ["Personal Training", "Strength", "Group Classes", "Swimming", "Cardio Equipment", "Functional Workouts"];

  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden flex items-center bg-bg-dark pt-20">
      {/* Background Moody Glows */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-brand-primary/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-primary/5 blur-[100px] rounded-full" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content */}
        <div className="lg:col-span-7 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-display font-black uppercase leading-[1] tracking-tighter mb-6 text-white">
              Push <span className="italic">Your</span><br />
              Limits with Us
            </h1>
            <p className="text-lg text-white/50 max-w-lg mb-10 leading-relaxed">
              From beginner to advanced, experience workouts designed to help you achieve peak performance and exceed your fitness goals.
            </p>
            
            <div className="flex flex-wrap items-center gap-6 mb-12">
              <button className="px-10 py-4 bg-brand-primary text-white text-lg font-bold rounded-full hover:scale-105 transition-transform flex items-center gap-2 group">
                Join Now <span className="group-hover:translate-x-1 transition-transform"> {">>"} </span>
              </button>
              <button className="flex items-center gap-3 text-white font-bold hover:text-brand-primary transition-colors group">
                <div className="w-12 h-12 rounded-full bg-brand-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="w-5 h-5 fill-white text-white ml-1" />
                </div>
                Watch Video
              </button>
            </div>

            {/* Social Proof */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[1,2,3].map(i => (
                    <img 
                      key={i}
                      src={`https://i.pravatar.cc/150?u=gym${i}`} 
                      className="w-12 h-12 rounded-full border-2 border-bg-dark object-cover" 
                      alt="User"
                    />
                  ))}
                  <div className="w-12 h-12 rounded-full border-2 border-bg-dark bg-white/10 flex items-center justify-center backdrop-blur-md">
                    <Plus className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div>
                  <div className="flex gap-1 mb-1">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} className="w-4 h-4 fill-brand-primary text-brand-primary" />
                    ))}
                  </div>
                  <div className="text-sm font-bold text-white/60">1.7k reviews</div>
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-3 pt-8">
              {tags.map((tag, i) => (
                <span key={i} className="px-5 py-2 rounded-full border border-white/10 bg-white/5 text-xs font-bold text-white/40 uppercase tracking-wider hover:border-brand-primary/30 hover:text-white/70 transition-colors cursor-default">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Content - Runner Image */}
        <div className="lg:col-span-5 relative h-full flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative w-full aspect-square lg:aspect-auto lg:h-[80vh]"
          >
            {/* The runner image - using a high quality placeholder that matches the vibe */}
            <img 
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
              className="w-full h-full object-contain z-10 relative drop-shadow-[0_0_50px_rgba(255,78,0,0.2)]"
              alt="Runner"
              referrerPolicy="no-referrer"
            />
            {/* Background decorative elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-primary/5 rounded-full blur-[100px] -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    { icon: <Dumbbell />, title: "Modern Equipment", desc: "Top-of-the-line machines from Hammer Strength and Life Fitness." },
    { icon: <Users />, title: "Expert Coaching", desc: "Certified personal trainers dedicated to your specific goals." },
    { icon: <Zap />, title: "High Intensity", desc: "Specialized zones for HIIT, CrossFit, and functional training." },
    { icon: <Shield />, title: "Premium Safety", desc: "Clean, sanitized environment with 24/7 security monitoring." },
    { icon: <Award />, title: "Luxury Amenities", desc: "Steam rooms, sauna, and a premium nutrition juice bar." },
    { icon: <Clock />, title: "24/7 Access", desc: "Train on your schedule with round-the-clock facility access." },
  ];

  return (
    <section id="features" className="py-24 bg-bg-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-brand-primary uppercase tracking-widest font-bold text-sm mb-4">Why Choose Us</h2>
            <h3 className="text-5xl md:text-6xl font-display font-black uppercase tracking-tighter">
              Push Your <span className="text-stroke">Limits</span>
            </h3>
          </div>
          <p className="text-white/50 max-w-md">
            We provide everything you need to reach your peak performance. From elite equipment to expert guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="glass-card p-8 group hover:bg-brand-primary transition-colors duration-500"
            >
              <div className="w-14 h-14 bg-brand-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-black transition-colors">
                {f.icon && <div className="text-brand-primary group-hover:text-brand-primary">{f.icon}</div>}
              </div>
              <h4 className="text-2xl font-display font-bold uppercase mb-4 transition-colors">{f.title}</h4>
              <p className="text-white/50 transition-colors">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Ambience = () => {
  const images = [
    "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=2075&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1574673139737-c44c12466d22?q=80&w=2070&auto=format&fit=crop",
  ];

  return (
    <section id="about" className="py-24 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          <div>
            <h2 className="text-brand-primary uppercase tracking-widest font-bold text-sm mb-4">The Atmosphere</h2>
            <h3 className="text-5xl md:text-6xl font-display font-black uppercase tracking-tighter mb-8 text-white">
              Elite <span className="text-stroke">Ambience</span>
            </h3>
            <p className="text-white/60 text-lg leading-relaxed mb-6">
              Our facility is designed to inspire greatness. From the moody industrial lighting to the high-fidelity sound system, every detail is crafted to keep you focused and motivated.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-4xl font-display font-black text-brand-primary mb-2">15k sqft</div>
                <p className="text-white/40 text-sm uppercase tracking-widest font-bold">Premium Space</p>
              </div>
              <div>
                <div className="text-4xl font-display font-black text-brand-primary mb-2">50+</div>
                <p className="text-white/40 text-sm uppercase tracking-widest font-bold">Elite Machines</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {images.map((img, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`rounded-2xl overflow-hidden ${i === 1 || i === 2 ? 'mt-8' : ''}`}
              >
                <img 
                  src={img} 
                  alt="Gym Ambience" 
                  className="w-full h-full object-cover aspect-square grayscale hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Classes = () => {
  const classes = [
    { title: "Bodybuilding", time: "08:00 AM", trainer: "Alex Rivera", img: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop" },
    { title: "Yoga & Zen", time: "10:00 AM", trainer: "Sarah Chen", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2020&auto=format&fit=crop" },
    { title: "HIIT Cardio", time: "05:00 PM", trainer: "Marcus Thorne", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop" },
    { title: "Powerlifting", time: "07:00 PM", trainer: "Alex Rivera", img: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=2070&auto=format&fit=crop" },
  ];

  return (
    <section id="classes" className="py-24 bg-bg-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-brand-primary uppercase tracking-widest font-bold text-sm mb-4">Our Programs</h2>
            <h3 className="text-5xl md:text-6xl font-display font-black uppercase tracking-tighter">
              World Class <span className="text-stroke">Sessions</span>
            </h3>
          </div>
          <button className="px-8 py-3 border border-white/20 rounded-full text-sm font-bold uppercase hover:bg-white hover:text-black transition-all">
            View Full Schedule
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {classes.map((c, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group overflow-hidden rounded-2xl aspect-[4/5]"
            >
              <img 
                src={c.img} 
                alt={c.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-brand-primary" />
                  <span className="text-xs font-bold text-brand-primary uppercase tracking-wider">{c.time}</span>
                </div>
                <h4 className="text-2xl font-display font-bold uppercase mb-1">{c.title}</h4>
                <p className="text-white/50 text-sm">with {c.trainer}</p>
                
                <button className="mt-4 w-full py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-xs font-bold uppercase opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                  Book This Class
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Trainers = () => {
  const trainers = [
    { name: "Alex Rivera", role: "Bodybuilding Pro", img: "https://images.unsplash.com/photo-1567013127542-490d757e51fe?q=80&w=1974&auto=format&fit=crop" },
    { name: "Sarah Chen", role: "HIIT Specialist", img: "https://images.unsplash.com/photo-1548690312-e3b507d17a47?q=80&w=1974&auto=format&fit=crop" },
    { name: "Marcus Thorne", role: "Strength Coach", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" },
  ];

  return (
    <section id="trainers" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-brand-primary uppercase tracking-widest font-bold text-sm mb-4">The Elite Team</h2>
          <h3 className="text-5xl md:text-6xl font-display font-black uppercase tracking-tighter">
            Meet Your <span className="text-stroke">Mentors</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trainers.map((t, i) => (
            <div key={i} className="relative group overflow-hidden rounded-2xl aspect-[3/4]">
              <img 
                src={t.img} 
                alt={t.name} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 p-8">
                <h4 className="text-2xl font-display font-bold uppercase">{t.name}</h4>
                <p className="text-brand-primary font-medium">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const MembershipForm = () => {
  return (
    <section className="py-24 bg-bg-dark relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-primary/5 -skew-x-12 translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-brand-primary uppercase tracking-widest font-bold text-sm mb-4">Join The Tribe</h2>
            <h3 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter mb-8">
              Start Your <br />
              <span className="text-stroke italic">Evolution</span> Today
            </h3>
            <p className="text-white/60 text-lg mb-8">
              Fill out the form to claim your free 7-day pass and a consultation with one of our master trainers. No strings attached.
            </p>
            <ul className="space-y-4">
              {["Free 7-Day Access", "Body Composition Analysis", "Custom Workout Plan", "Nutrition Guide"].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-brand-primary rounded-full flex items-center justify-center">
                    <Zap className="text-black w-3 h-3" />
                  </div>
                  <span className="font-bold uppercase tracking-tight">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card p-8 md:p-12">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-white/40">First Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-brand-primary transition-colors" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-white/40">Last Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-brand-primary transition-colors" placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-white/40">Email Address</label>
                <input type="email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-brand-primary transition-colors" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-white/40">Phone Number</label>
                <input type="tel" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-brand-primary transition-colors" placeholder="+1 (555) 000-0000" />
              </div>
              <button className="w-full py-5 bg-brand-primary text-black font-black uppercase rounded-xl hover:scale-[1.02] transition-transform neon-glow">
                Claim My Free Pass
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black py-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Zap className="text-brand-primary w-8 h-8 fill-brand-primary" />
              <span className="text-2xl font-display font-black tracking-tighter">FFL</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed">
              The premier destination for fitness enthusiasts. We don't just build bodies, we build legends.
            </p>
          </div>
          
          <div>
            <h5 className="font-bold uppercase tracking-widest text-sm mb-6">Quick Links</h5>
            <ul className="space-y-4 text-white/40 text-sm">
              <li><a href="#" className="hover:text-brand-primary transition-colors">Membership</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Class Schedule</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Personal Training</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Store</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold uppercase tracking-widest text-sm mb-6">Location</h5>
            <ul className="space-y-4 text-white/40 text-sm">
              <li>123 Muscle Street</li>
              <li>Iron District, NY 10001</li>
              <li>Mon - Sun: 24/7</li>
              <li>+1 (555) FIT-GYM</li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold uppercase tracking-widest text-sm mb-6">Follow Us</h5>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary hover:text-black transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary hover:text-black transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary hover:text-black transition-all">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/20 uppercase tracking-widest font-bold">
          <p>© 2024 FFL GYM. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppButton = () => {
  return (
    <a 
      href="https://wa.me/1234567890" 
      target="_blank" 
      rel="noreferrer"
      className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
    >
      <MessageCircle className="text-white w-8 h-8" fill="white" />
    </a>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Ambience />
      <Features />
      <Classes />
      <Trainers />
      <MembershipForm />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { 
  Globe, 
  ShieldCheck, 
  BadgePercent, 
  FileText, 
  Truck, 
  MapPin, 
  Mail, 
  Phone,
  ArrowRight,
  Activity,
  CheckCircle2,
  Syringe,
  Pill,
  HeartPulse,
  Stethoscope
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

function CountUp({ to, suffix = "", duration = 1.8 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest).toString());

  useEffect(() => {
    if (inView) {
      const controls = animate(count, to, { duration, ease: "easeOut" });
      return controls.stop;
    }
  }, [inView, to, duration, count]);

  return (
    <span ref={ref} className="inline-flex items-baseline">
      <motion.span>{rounded}</motion.span>
      {suffix && <span>{suffix}</span>}
    </span>
  );
}

export default function Home() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      toast({
        title: "Inquiry Sent Successfully",
        description: "Our export team will contact you within 24 hours.",
      });
      setIsSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent("Hello, I'm interested in your pharmaceutical export services. Could you please share more details?");
    window.open(`https://wa.me/918169789848?text=${message}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground overflow-x-hidden selection:bg-accent selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40 transition-all">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-8 h-8 text-accent" />
            <span className="font-serif font-bold text-xl tracking-tight leading-none text-primary">
              AL MURTAZA<br/><span className="text-sm tracking-widest text-muted-foreground font-sans font-medium uppercase">Int'l Pharma</span>
            </span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-muted-foreground">
            <a href="#about" className="hover:text-primary transition-colors">About Us</a>
            <a href="#products" className="hover:text-primary transition-colors">Products</a>
            <a href="#markets" className="hover:text-primary transition-colors">Global Markets</a>
          </div>
          <Button onClick={handleWhatsApp} className="bg-accent hover:bg-accent/90 text-white rounded-full px-6">
            Contact Export Team
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6 overflow-hidden min-h-[90vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-globe.png" 
            alt="Global Pharmaceutical Export" 
            className="w-full h-full object-cover opacity-90 mix-blend-multiply dark:mix-blend-lighten"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>
        
        <div className="container mx-auto relative z-10">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-6 border border-accent/20">
                <Globe className="w-4 h-4" />
                Premium Global Pharmaceutical Exporter
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6 font-serif text-primary">
                Bridging India's Pharma Excellence to the <span className="text-accent italic">World.</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl font-light">
                Reliable pharmaceutical export partner supplying premium quality medicines and healthcare products to international buyers across the Gulf, USA, UK, and Africa.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Button size="lg" onClick={handleWhatsApp} className="bg-accent hover:bg-accent/90 text-white rounded-full px-8 h-14 text-base shadow-lg shadow-accent/20">
                  WhatsApp Inquiry
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base border-primary/20 hover:bg-primary/5" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>
                  View Export Categories
                </Button>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-10 pt-8 border-t border-primary/10"
              >
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4 font-semibold">Internationally Approved Standards</p>
                <div className="flex flex-wrap items-center gap-3">
                  {["WHO-GMP", "EU-GMP", "USFDA"].map((cert) => (
                    <div
                      key={cert}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/5 border border-primary/15 backdrop-blur-sm"
                    >
                      <ShieldCheck className="w-4 h-4 text-accent" />
                      <span className="text-sm font-bold text-primary tracking-wide">{cert}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Pillars */}
      <section className="py-12 border-y border-border/50 bg-card relative z-20">
        <div className="container mx-auto px-6">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center divide-x divide-border/50"
          >
            {[
              { icon: ShieldCheck, title: "Trusted Sourcing", subtitle: "Indian Network" },
              { icon: BadgePercent, title: "Competitive", subtitle: "Export Pricing" },
              { icon: FileText, title: "Documentation", subtitle: "International Support" },
              { icon: Truck, title: "Fast Coordination", subtitle: "Shipment Tracking" },
              { icon: Globe, title: "Global Focus", subtitle: "Gulf & Africa" }
            ].map((pillar, i) => (
              <motion.div key={i} variants={itemVariants} className="flex flex-col items-center justify-center px-4 first:pl-0 last:pr-0 border-none">
                <pillar.icon className="w-8 h-8 text-accent mb-4" />
                <h4 className="font-bold text-primary text-sm uppercase tracking-wider">{pillar.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">{pillar.subtitle}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About / Quality */}
      <section id="about" className="py-24 px-6 relative">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-muted relative">
                <img src="/pharma-lab.png" alt="Quality Pharmaceutical Laboratory" className="object-cover w-full h-full" />
                <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-3xl"></div>
              </div>
              
              <div className="absolute -bottom-8 -right-8 bg-card p-8 rounded-3xl shadow-xl border border-border/50 max-w-xs">
                <div className="text-5xl font-serif font-bold text-accent mb-2">30+</div>
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Countries Served Worldwide</div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-3">Corporate Overview</h2>
              <h3 className="text-4xl lg:text-5xl font-serif font-bold text-primary mb-6 leading-tight">
                Professional Pharmaceutical Exporters from India
              </h3>
              <p className="text-lg text-muted-foreground mb-5 leading-relaxed font-light">
                AL MURTAZA INTERNATIONAL PHARMA is a Mumbai-based pharmaceutical export house dedicated to delivering India's finest medicines and healthcare products to the world. Backed by a robust sourcing network of trusted Indian manufacturers, we serve hospitals, distributors, pharmacies, and government buyers across the Gulf, the United States, the United Kingdom, and Africa.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed font-light">
                We pride ourselves on being more than just a supplier — we are a long-term partner. Every shipment is handled with end-to-end care: rigorous quality checks, complete export documentation, transparent pricing, and responsive communication from inquiry to delivery. Our clients choose us for one reason: dependable service, every single time.
              </p>
              
              <div className="space-y-6">
                {[
                  "Trusted nationwide network of vetted Indian manufacturers",
                  "Complete export documentation and regulatory support",
                  "Competitive pricing with transparent, all-inclusive quotations",
                  "Fast, reliable shipment coordination to 30+ countries"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="mt-1 bg-accent/10 p-1 rounded-full">
                      <CheckCircle2 className="w-5 h-5 text-accent" />
                    </div>
                    <p className="text-primary font-medium">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="py-16 px-6 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-accent blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full bg-secondary blur-3xl" />
        </div>
        <div className="container mx-auto relative">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center"
          >
            {[
              { to: 30, suffix: "+", label: "Countries Served" },
              { to: 8, suffix: "", label: "Product Categories" },
              { to: 24, suffix: "h", label: "Inquiry Response" },
              { to: 100, suffix: "%", label: "Documentation Support" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="flex flex-col items-center justify-center px-2 md:border-r last:border-r-0 border-primary-foreground/10"
              >
                <div className="text-5xl lg:text-6xl font-serif font-bold text-accent mb-2">
                  <CountUp to={stat.to} suffix={stat.suffix} />
                </div>
                <div className="text-xs md:text-sm font-medium uppercase tracking-widest text-primary-foreground/70">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-24 px-6 bg-card border-y border-border/50">
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-3">Export Portfolio</h2>
            <h3 className="text-4xl lg:text-5xl font-serif font-bold text-primary mb-6">Comprehensive Product Categories</h3>
            <p className="text-lg text-muted-foreground font-light">
              We source and export a wide range of WHO-GMP, EU-GMP, and USFDA-approved pharmaceutical products, medical devices, and healthcare supplies tailored to international market requirements.
            </p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { name: 'OTC Medicines', icon: Pill },
              { name: 'Antibiotics', icon: Activity },
              { name: 'Cardiac Medicines', icon: HeartPulse },
              { name: 'General Pharma', icon: ShieldCheck },
              { name: 'Tablets & Capsules', icon: Pill },
              { name: 'Syrups & Injections', icon: Syringe },
              { name: 'Surgical Products', icon: Stethoscope },
              { name: 'Healthcare Supplies', icon: Activity },
            ].map((category, i) => (
              <motion.div
                key={category.name}
                variants={itemVariants}
                className="group p-8 rounded-2xl bg-background border border-border/60 hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-accent transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                <category.icon className="w-10 h-10 text-muted-foreground group-hover:text-accent transition-colors mb-6" />
                <h4 className="text-xl font-bold text-primary mb-2">{category.name}</h4>
                <p className="text-sm text-muted-foreground">Premium quality sourcing for global distribution.</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Export Markets */}
      <section id="markets" className="py-24 px-6 relative overflow-hidden bg-primary text-primary-foreground">
        <div className="absolute inset-0 opacity-10">
          <img src="/shipping-logistics.png" alt="Logistics" className="w-full h-full object-cover mix-blend-luminosity" />
        </div>
        <div className="container mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Globe className="w-12 h-12 text-accent mx-auto mb-6 opacity-80" />
            <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6">Global Export Markets</h2>
            <p className="text-lg text-primary-foreground/70 font-light">
              Supplying high-quality pharmaceutical products to regulated and emerging markets across continents with dedicated regulatory support.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            <div>
              <h4 className="text-xl font-bold text-accent mb-6 flex items-center gap-2 border-b border-primary-foreground/10 pb-4">
                <MapPin className="w-5 h-5" /> Gulf Countries
              </h4>
              <ul className="space-y-3">
                {['Saudi Arabia', 'UAE', 'Oman', 'Qatar', 'Kuwait', 'Bahrain', 'Yemen', 'Iraq', 'Jordan', 'Lebanon'].map(country => (
                  <li key={country} className="flex items-center gap-3 text-primary-foreground/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent/50" /> {country}
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-xl font-bold text-secondary mb-6 flex items-center gap-2 border-b border-primary-foreground/10 pb-4">
                <MapPin className="w-5 h-5" /> African Markets
              </h4>
              <ul className="space-y-3 grid grid-cols-2 gap-x-4">
                {['Kenya', 'Nigeria', 'Tanzania', 'South Africa', 'Uganda', 'Ghana', 'Ethiopia', 'Rwanda'].map(country => (
                  <li key={country} className="flex items-center gap-3 text-primary-foreground/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary/50" /> {country}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-2 border-b border-primary-foreground/10 pb-4">
                <MapPin className="w-5 h-5" /> Western Markets
              </h4>
              <ul className="space-y-3">
                {['United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France', 'Netherlands', 'Spain', 'Italy', 'New Zealand'].map(country => (
                  <li key={country} className="flex items-center gap-3 text-primary-foreground/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-white/50" /> {country}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 px-6 bg-background">
        <div className="container mx-auto">
          <div className="max-w-6xl mx-auto bg-card rounded-3xl shadow-xl border border-border overflow-hidden">
            <div className="grid lg:grid-cols-5">
              <div className="lg:col-span-2 bg-primary p-12 text-primary-foreground flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
                
                <div className="relative z-10">
                  <h3 className="text-3xl font-serif font-bold mb-4">Get In Touch</h3>
                  <p className="text-primary-foreground/70 mb-12 font-light leading-relaxed">
                    Looking for a reliable pharmaceutical supplier from India? Contact us today for product inquiries, quotations, and export discussions.
                  </p>
                  
                  <div className="space-y-8">
                    <div className="flex items-start gap-4">
                      <Mail className="w-6 h-6 text-accent mt-1" />
                      <div>
                        <div className="text-sm text-primary-foreground/50 uppercase tracking-wider mb-1">Email Us</div>
                        <a href="mailto:almurtazapharma@gmail.com" className="text-lg font-medium hover:text-accent transition-colors">almurtazapharma@gmail.com</a>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Phone className="w-6 h-6 text-accent mt-1" />
                      <div>
                        <div className="text-sm text-primary-foreground/50 uppercase tracking-wider mb-1">Call / WhatsApp</div>
                        <a href="https://wa.me/918169789848" target="_blank" rel="noreferrer" className="text-lg font-medium hover:text-accent transition-colors">+91 81697 89848</a>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <MapPin className="w-6 h-6 text-accent mt-1" />
                      <div>
                        <div className="text-sm text-primary-foreground/50 uppercase tracking-wider mb-1">Headquarters</div>
                        <div className="text-lg font-medium">Mumbai, India</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="lg:col-span-3 p-12 lg:p-16">
                <h4 className="text-2xl font-bold text-primary mb-8">Send an Inquiry</h4>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-primary">Full Name</label>
                      <Input required placeholder="John Doe" className="h-12 bg-background border-border/60 focus-visible:ring-accent" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-primary">Company Name</label>
                      <Input required placeholder="Pharma Distributors LLC" className="h-12 bg-background border-border/60 focus-visible:ring-accent" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-primary">Email Address</label>
                    <Input required type="email" placeholder="john@example.com" className="h-12 bg-background border-border/60 focus-visible:ring-accent" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-primary">Target Market / Country</label>
                    <Input required placeholder="e.g. UAE, Kenya" className="h-12 bg-background border-border/60 focus-visible:ring-accent" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-primary">Product Requirements</label>
                    <Textarea required placeholder="Please list specific molecules, categories, or general inquiry details..." className="min-h-[120px] resize-none bg-background border-border/60 focus-visible:ring-accent p-4" />
                  </div>
                  <Button type="submit" disabled={isSubmitting} className="w-full h-14 text-base font-bold bg-primary hover:bg-primary/90 text-white rounded-xl mt-4">
                    {isSubmitting ? "Sending..." : "Submit Inquiry"}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary pt-16 pb-8 px-6 border-t border-primary-foreground/10">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Activity className="w-6 h-6 text-accent" />
                <span className="font-serif font-bold text-xl text-white">AL MURTAZA</span>
              </div>
              <p className="text-primary-foreground/60 max-w-sm mb-6 font-light">
                Premium Global Pharmaceutical Exporter bridging India's manufacturing excellence with international healthcare needs.
              </p>
            </div>
            
            <div>
              <h5 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Quick Links</h5>
              <ul className="space-y-3 text-primary-foreground/60 font-light">
                <li><a href="#about" className="hover:text-accent transition-colors">About Us</a></li>
                <li><a href="#products" className="hover:text-accent transition-colors">Product Categories</a></li>
                <li><a href="#markets" className="hover:text-accent transition-colors">Global Markets</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Legal</h5>
              <ul className="space-y-3 text-primary-foreground/60 font-light">
                <li><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Compliance & Certifications</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-primary-foreground/10">
            <p className="text-xs uppercase tracking-widest text-primary-foreground/50 mb-5 text-center md:text-left font-semibold">Internationally Approved Standards</p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-8">
              {["WHO-GMP", "EU-GMP", "USFDA", "CDSCO", "ISO 9001"].map((cert) => (
                <div
                  key={cert}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-foreground/5 border border-primary-foreground/15"
                >
                  <ShieldCheck className="w-4 h-4 text-accent" />
                  <span className="text-sm font-bold text-white tracking-wide">{cert}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-primary-foreground/10 text-center flex flex-col md:flex-row items-center justify-between gap-4 text-primary-foreground/50 text-sm font-light">
            <p>© 2026 AL MURTAZA INTERNATIONAL PHARMA. All Rights Reserved.</p>
            <p>Designed for Global Trade.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
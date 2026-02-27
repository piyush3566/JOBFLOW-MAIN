import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Download, FileText, Layout, Shield, Sparkles, Star, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const features = [
  { icon: Shield, title: "ATS Friendly", desc: "Optimized formatting that passes Applicant Tracking Systems every time." },
  { icon: Layout, title: "Beautiful Templates", desc: "Professionally designed templates that make your resume stand out." },
  { icon: Download, title: "Instant PDF", desc: "Download your resume as a high-quality PDF in one click." },
  { icon: Zap, title: "Lightning Fast", desc: "Build your complete resume in under 10 minutes." },
  { icon: Sparkles, title: "Live Preview", desc: "See changes in real-time as you fill in your details." },
  { icon: FileText, title: "Multiple Formats", desc: "Choose from various professional layouts and styles." },
];

const testimonials = [
  { name: "Sarah Chen", role: "Software Engineer", text: "JobFlow helped me land my dream job at a top tech company. The templates are stunning!", rating: 5 },
  { name: "Marcus Johnson", role: "Product Manager", text: "Best resume builder I've used. The live preview feature is a game-changer.", rating: 5 },
  { name: "Emily Rodriguez", role: "UX Designer", text: "Clean, professional, and incredibly easy to use. Got 3 interview calls in a week!", rating: 5 },
];

const Landing = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 gradient-subtle opacity-60" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/8 rounded-full blur-3xl" />

        <div className="container mx-auto relative z-10 text-center max-w-4xl">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-6">
              <Sparkles className="w-3.5 h-3.5" /> Trusted by 50,000+ job seekers
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-[1.1]"
            initial="hidden" animate="visible" variants={fadeUp} custom={1}
          >
            Build a Resume That
            <br />
            <span className="gradient-text">Gets You Hired</span>
          </motion.h1>

          <motion.p
            className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto"
            initial="hidden" animate="visible" variants={fadeUp} custom={2}
          >
            Create professional, ATS-friendly resumes in minutes. Choose from beautiful templates, customize every detail, and download instantly.
          </motion.p>

          <motion.div className="flex flex-col sm:flex-row gap-4 justify-center" initial="hidden" animate="visible" variants={fadeUp} custom={3}>
            <Link to="/builder">
              <Button size="lg" className="gradient-primary text-primary-foreground border-0 rounded-xl px-8 h-12 text-base font-medium shadow-elevated hover:opacity-90 transition-opacity">
                Build Your Resume Now <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link to="/templates">
              <Button variant="outline" size="lg" className="rounded-xl px-8 h-12 text-base font-medium border-border/60">
                View Templates
              </Button>
            </Link>
          </motion.div>

          <motion.div
            className="mt-12 flex items-center justify-center gap-6 text-sm text-muted-foreground"
            initial="hidden" animate="visible" variants={fadeUp} custom={4}
          >
            {["Free to use", "No sign-up required", "ATS optimized"].map(t => (
              <span key={t} className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-primary" /> {t}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div className="text-center mb-14" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-3xl font-bold mb-3">Everything You Need</h2>
            <p className="text-muted-foreground max-w-lg mx-auto">Powerful features to create the perfect resume and land your dream job.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                className="glass-card p-6 hover:shadow-elevated transition-all duration-300 group"
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}
              >
                <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <f.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 gradient-subtle">
        <div className="container mx-auto max-w-6xl">
          <motion.div className="text-center mb-14" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-3xl font-bold mb-3">Loved by Job Seekers</h2>
            <p className="text-muted-foreground">See what our users have to say about JobFlow.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                className="glass-card p-6"
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}
              >
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm mb-4 text-muted-foreground">"{t.text}"</p>
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div className="text-center mb-14" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-3xl font-bold mb-3">Simple Pricing</h2>
            <p className="text-muted-foreground">Start for free, upgrade when you need more.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {[
              { name: "Free", price: "$0", desc: "Perfect to get started", features: ["1 Resume", "3 Templates", "PDF Download", "ATS Friendly"], cta: "Get Started" },
              { name: "Pro", price: "$9", desc: "For serious job seekers", features: ["Unlimited Resumes", "All Templates", "Priority Support", "Custom Branding", "Cover Letter Builder"], cta: "Go Pro", featured: true },
            ].map((plan, i) => (
              <motion.div
                key={plan.name}
                className={`rounded-2xl p-8 border ${plan.featured ? "gradient-primary text-primary-foreground border-transparent shadow-elevated" : "bg-card border-border shadow-card"}`}
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}
              >
                <h3 className="font-semibold text-lg">{plan.name}</h3>
                <div className="mt-2 mb-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className={`text-sm ${plan.featured ? "text-primary-foreground/70" : "text-muted-foreground"}`}>/month</span>
                </div>
                <p className={`text-sm mb-6 ${plan.featured ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{plan.desc}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 flex-shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <Link to="/builder">
                  <Button
                    className={`w-full rounded-xl h-11 ${plan.featured ? "bg-card text-foreground hover:bg-card/90" : "gradient-primary text-primary-foreground border-0"}`}
                    variant={plan.featured ? "outline" : "default"}
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <motion.div
          className="container mx-auto max-w-3xl gradient-primary rounded-3xl p-12 text-center text-primary-foreground shadow-elevated"
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}
        >
          <h2 className="text-3xl font-bold mb-3">Ready to Land Your Dream Job?</h2>
          <p className="text-primary-foreground/80 mb-6">Join thousands of professionals who've built their perfect resume with JobFlow.</p>
          <Link to="/builder">
            <Button size="lg" className="bg-card text-foreground hover:bg-card/90 rounded-xl px-8 h-12 text-base font-medium">
              Start Building Now <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;

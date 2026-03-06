import { Link } from "react-router-dom";
import { Hand, Mic, Globe, Brain, Eye, Shield, ArrowRight, Sparkles } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const steps = [
  { icon: Hand, title: "Capture Gesture", desc: "Our AI detects hand signs in real-time using your camera" },
  { icon: Brain, title: "AI Processes", desc: "CNN model classifies gestures with high accuracy" },
  { icon: Globe, title: "Translate & Speak", desc: "Converts to text, speech, and multilingual output" },
];

const features = [
  { icon: Eye, title: "Real-Time Detection", desc: "OpenCV-powered gesture recognition with live bounding box overlays" },
  { icon: Mic, title: "Voice Translation", desc: "Speak naturally and see your words converted to sign language animations" },
  { icon: Globe, title: "Multilingual", desc: "Full support for English and Urdu with instant translation" },
  { icon: Brain, title: "Sentiment Analysis", desc: "Understand emotional context behind every conversation" },
  { icon: Shield, title: "Accessibility First", desc: "ARIA-compliant, keyboard navigable, high-contrast support" },
  { icon: Sparkles, title: "Custom Training", desc: "Train the model with your own gestures for personalized recognition" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 glass-card border-b border-border/50 backdrop-blur-xl">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <div className="flex items-center gap-2">
            <Hand className="h-6 w-6 text-primary" />
            <span className="font-display font-bold text-lg text-foreground">Assistive Vocalizer</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/dashboard" className="btn-hero-outline text-sm px-5 py-2">
              Dashboard
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero-gradient relative overflow-hidden pt-16">
        <div className="absolute inset-0 opacity-30">
          <img src={heroBg} alt="" className="w-full h-full object-cover" aria-hidden="true" />
        </div>
        <div className="relative container mx-auto px-4 py-24 md:py-36 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 mb-8 animate-fade-in">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI-Powered Communication</span>
          </div>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 animate-fade-in leading-tight" style={{ animationDelay: "0.1s" }}>
            Bridging Communication
            <br />
            <span className="bg-gradient-to-r from-primary to-info bg-clip-text text-transparent">Through AI</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/70 max-w-2xl mx-auto mb-10 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Two-way communication between sign language users and everyone else — powered by real-time gesture recognition, speech synthesis, and multilingual translation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <Link to="/dashboard" className="btn-hero inline-flex items-center gap-2">
              Start Gesture Recognition <ArrowRight className="h-5 w-5" />
            </Link>
            <Link to="/dashboard?mode=voice" className="btn-hero-outline border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/5 hover:border-primary-foreground/40 inline-flex items-center gap-2">
              <Mic className="h-5 w-5" /> Start Voice Translation
            </Link>
          </div>
        </div>
        {/* Gradient fade to background */}
        <div className="h-24 bg-gradient-to-b from-transparent to-background" />
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">How It Works</h2>
          <p className="text-muted-foreground text-lg max-w-lg mx-auto">Three simple steps to seamless communication</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((step, i) => (
            <div key={step.title} className="text-center animate-fade-in" style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="mx-auto w-16 h-16 rounded-2xl accent-gradient flex items-center justify-center mb-5 glow-border">
                <step.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <div className="text-sm font-semibold text-primary mb-2">Step {i + 1}</div>
              <h3 className="font-display text-xl font-bold text-foreground mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-secondary/50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">Key Features</h2>
            <p className="text-muted-foreground text-lg max-w-lg mx-auto">Built for inclusivity, powered by cutting-edge AI</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {features.map((f, i) => (
              <div key={f.title} className="feature-card animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center mb-4">
                  <f.icon className="h-5 w-5 text-accent-foreground" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accessibility Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="glass-card p-8 md:p-12 text-center max-w-3xl mx-auto glow-border">
          <Shield className="h-10 w-10 text-primary mx-auto mb-5" />
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">Accessibility at the Core</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            High contrast mode, large accessible buttons, keyboard navigation, ARIA-compliant components, and clear visual feedback — designed for everyone.
          </p>
          <Link to="/dashboard" className="btn-hero inline-flex items-center gap-2">
            Try It Now <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Assistive Vocalizer — Sign Language Recognition & Translation System</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

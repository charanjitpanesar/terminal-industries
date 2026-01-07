
import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, 
  ChevronDown, 
  Linkedin, 
  Mail, 
  MapPin, 
  CheckCircle2, 
  Play,
  Globe,
  TrendingUp,
  ShieldAlert,
  Grid
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { YardStatsChart } from './components/DataViz';
import { TEAM, FEATURES, CAPABILITIES, FAQS } from './constants';

const App: React.FC = () => {
  const [isDark, setIsDark] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    document.documentElement.className = isDark ? 'dark' : 'light';
    document.body.className = isDark 
      ? 'bg-terminal-deep text-terminal-silver' 
      : 'bg-terminal-silver text-terminal-deep';
  }, [isDark]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  return (
    <div className="min-h-screen font-sans selection:bg-terminal-neon selection:text-terminal-deep overflow-x-hidden transition-colors duration-500">
      <Navbar isDark={isDark} toggleTheme={() => setIsDark(!isDark)} />

      {/* High-Fidelity Hero Section */}
      <section 
        ref={heroRef}
        onMouseMove={handleMouseMove}
        className="relative min-h-screen flex items-center overflow-hidden pt-20 cursor-default"
        style={{ '--x': `${mousePos.x}px`, '--y': `${mousePos.y}px` } as any}
      >
        {/* Background Visual Layers */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-terminal-deep opacity-100 dark:block hidden"></div>
          <div className="absolute inset-0 bg-terminal-silver opacity-100 dark:hidden block"></div>
          
          {/* Subtle Grid Pattern visible on spotlight */}
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.1] spotlight-mask transition-opacity duration-1000" 
               style={{ backgroundImage: 'radial-gradient(#38bdf8 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
          
          {/* Ghost Typography Background */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full whitespace-nowrap opacity-[0.02] dark:opacity-[0.04] pointer-events-none select-none">
            <span className="text-[20vw] font-black font-heading animate-drift inline-block">TERMINAL INDUSTRIES TERMINAL INDUSTRIES</span>
          </div>

          {/* Animated Glows */}
          <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-terminal-accent/10 dark:bg-terminal-accent/20 blur-[140px] rounded-full animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-terminal-neon/5 dark:bg-terminal-neon/10 blur-[140px] rounded-full animate-pulse-slow delay-1000"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-terminal-neon/10 border border-terminal-neon/20 text-terminal-neon text-xs font-bold uppercase tracking-[0.2em] animate-fade-in">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-terminal-neon opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-terminal-neon"></span>
                </span>
                AI-Native Operations Engine
              </div>
              
              <div className="space-y-6">
                <div className="reveal-mask overflow-hidden">
                  <h1 className="text-6xl md:text-8xl font-extrabold font-heading leading-[1.1] tracking-tight animate-reveal">
                    The Yard of <br />
                    <span className="text-gradient">the Future.</span>
                  </h1>
                </div>
                <div className="reveal-mask overflow-hidden delay-300">
                  <p className="text-xl md:text-2xl text-terminal-muted leading-relaxed max-w-xl animate-reveal [animation-delay:0.4s]">
                    Transforming manual supply chain bottlenecks into strategic, automated operational advantage.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-5 pt-6 animate-fade-in [animation-delay:0.8s]">
                <button className="px-10 py-5 bg-terminal-neon text-terminal-deep font-bold rounded-full hover:scale-105 hover:shadow-[0_0_30px_rgba(56,189,248,0.4)] transition-all flex items-center gap-2 group">
                  Start Your Consultation
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-10 py-5 border border-terminal-muted/30 hover:border-terminal-neon hover:bg-terminal-neon/5 transition-all text-terminal-muted dark:text-terminal-silver light:text-terminal-deep font-bold rounded-full">
                  Explore Platform
                </button>
              </div>
            </div>

            <div className="relative group perspective-1000 hidden lg:block">
              {/* Floating Data Points Interaction */}
              <div className="absolute -top-12 -left-12 p-6 glass border border-terminal-muted/20 rounded-2xl z-20 animate-float shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-500/20 rounded-lg"><TrendingUp className="w-5 h-5 text-green-500" /></div>
                  <div>
                    <div className="text-xs text-terminal-muted font-bold uppercase tracking-wider">Turnaround</div>
                    <div className="text-xl font-bold font-heading">-42%</div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-10 -right-10 p-6 glass border border-terminal-muted/20 rounded-2xl z-20 animate-float delay-700 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-terminal-neon/20 rounded-lg"><ShieldAlert className="w-5 h-5 text-terminal-neon" /></div>
                  <div>
                    <div className="text-xs text-terminal-muted font-bold uppercase tracking-wider">Accuracy</div>
                    <div className="text-xl font-bold font-heading">99.9%</div>
                  </div>
                </div>
              </div>

              <div className="relative glass border border-terminal-muted/20 rounded-[40px] p-6 overflow-hidden shadow-2xl group-hover:rotate-1 group-hover:-translate-y-2 transition-transform duration-700">
                <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden bg-terminal-charcoal">
                  <img 
                    src="https://picsum.photos/800/1000?random=111" 
                    alt="AI Interface" 
                    className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-terminal-deep via-transparent to-transparent"></div>
                  
                  {/* Digital HUD Overlays */}
                  <div className="absolute inset-0 flex flex-col justify-end p-8 space-y-4">
                    <div className="h-0.5 w-full bg-terminal-neon/30 relative">
                       <div className="absolute top-0 left-0 h-full w-1/3 bg-terminal-neon shadow-[0_0_10px_#38bdf8]"></div>
                    </div>
                    <div className="flex justify-between items-end">
                      <div className="space-y-1">
                        <div className="text-[10px] font-black text-terminal-neon tracking-widest uppercase">Autonomous Scanner ID</div>
                        <div className="text-2xl font-mono text-white">TRK-8829-QX</div>
                      </div>
                      <div className="text-right">
                         <div className="text-[10px] font-bold text-white/50 uppercase">Location</div>
                         <div className="text-sm font-bold text-white">Gate A-04</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 border-y border-terminal-muted/10">
        <div className="container mx-auto px-6">
          <p className="text-center text-terminal-muted text-sm uppercase tracking-[0.2em] font-bold mb-12">The Backbone of Global Enterprise</p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-50 dark:opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
            {['RYDER', 'GARTNER', 'COCA-COLA', 'HP', 'MANHATTAN'].map(brand => (
              <span key={brand} className="text-2xl font-black tracking-tighter">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Product Section - Terminal YOS */}
      <section id="product" className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
            <h2 className="text-terminal-neon font-bold uppercase tracking-widest text-sm">The OS of Logistics</h2>
            <h3 className="text-4xl md:text-6xl font-extrabold font-heading">Terminal YOS™</h3>
            <p className="text-lg text-terminal-muted">Modern yard management isn't about dots on a map—it's about deterministic automated workflows.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="grid md:grid-cols-2 gap-6">
                {FEATURES.map((feature, i) => (
                  <div key={i} className="glass p-8 rounded-3xl border border-terminal-muted/10 hover:border-terminal-neon/30 transition-all group hover:-translate-y-1">
                    <div className="w-12 h-12 rounded-xl bg-terminal-muted/5 flex items-center justify-center mb-6 group-hover:bg-terminal-neon/10 group-hover:scale-110 transition-all">
                      {feature.icon}
                    </div>
                    <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
                    <p className="text-terminal-muted leading-relaxed text-sm">{feature.description}</p>
                  </div>
                ))}
              </div>
              <div className="glass p-8 rounded-3xl border border-terminal-muted/10 overflow-hidden relative">
                <div className="flex items-center justify-between mb-8 relative z-10">
                  <div>
                    <h4 className="text-xl font-bold">Live Performance Matrix</h4>
                    <p className="text-sm text-terminal-muted">Optimizing 48,000+ daily yard maneuvers.</p>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-terminal-neon/10 text-terminal-neon text-[10px] font-bold uppercase">Engine: Stable</div>
                </div>
                <YardStatsChart />
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-terminal-neon p-10 rounded-3xl text-terminal-deep flex flex-col justify-between h-full shadow-2xl">
                <div className="space-y-8">
                  <h4 className="text-4xl font-black leading-none">Built for Scale. Built for Speed.</h4>
                  <ul className="space-y-6">
                    {[
                      '2-Week Hardware Integration',
                      'SOC-2 Type II Certified',
                      'Native ERP Integration',
                      'Predictive Yard Congestion'
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0" />
                        <span className="font-bold text-lg">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button className="mt-12 w-full py-5 bg-terminal-deep text-terminal-silver rounded-2xl font-bold hover:opacity-90 transition-opacity">
                  Download Whitepaper
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl space-y-4">
              <h2 className="text-terminal-neon font-bold uppercase tracking-widest text-sm">Leadership</h2>
              <h3 className="text-4xl md:text-5xl font-bold font-heading">The Architects of Mobility.</h3>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {TEAM.map((member, i) => (
              <div key={i} className="group">
                <div className="relative mb-6 rounded-2xl overflow-hidden aspect-[4/5] border border-terminal-muted/10 bg-terminal-charcoal">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                  <div className="absolute inset-0 bg-terminal-neon/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute bottom-4 right-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-500">
                    <a href="#" className="w-10 h-10 rounded-full bg-terminal-neon flex items-center justify-center shadow-lg">
                      <Linkedin className="w-5 h-5 text-terminal-deep" />
                    </a>
                  </div>
                </div>
                <h4 className="text-lg font-bold">{member.name}</h4>
                <p className="text-terminal-neon font-bold text-[10px] uppercase tracking-wider mb-2">{member.role}</p>
                <p className="text-xs text-terminal-muted leading-relaxed line-clamp-2">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ & Contact Integrated */}
      <section id="faq" className="py-24 border-t border-terminal-muted/10">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-20">
          <div>
            <h3 className="text-4xl font-bold font-heading mb-12">Yard Operations Intelligence FAQ</h3>
            <div className="space-y-4">
              {FAQS.map((faq, i) => (
                <div key={i} className="glass rounded-2xl border border-terminal-muted/10 overflow-hidden transition-all duration-300">
                  <button 
                    className="w-full p-6 text-left flex justify-between items-center hover:bg-terminal-neon/5 transition-colors"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span className="font-bold text-lg pr-8">{faq.question}</span>
                    <ChevronDown className={`w-5 h-5 text-terminal-muted transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  <div className={`transition-all duration-300 overflow-hidden ${openFaq === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className="p-6 pt-0 text-terminal-muted leading-relaxed text-sm">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div id="contact" className="space-y-10">
            <div className="glass p-10 rounded-[40px] border border-terminal-muted/20">
              <h3 className="text-3xl font-bold mb-8">Ready to Automate?</h3>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="Name" className="w-full bg-terminal-muted/5 border border-terminal-muted/10 rounded-xl px-5 py-4 focus:border-terminal-neon outline-none" />
                  <input type="email" placeholder="Work Email" className="w-full bg-terminal-muted/5 border border-terminal-muted/10 rounded-xl px-5 py-4 focus:border-terminal-neon outline-none" />
                </div>
                <select className="w-full bg-terminal-muted/5 border border-terminal-muted/10 rounded-xl px-5 py-4 focus:border-terminal-neon outline-none appearance-none">
                  <option>Select Inquiry Type</option>
                  <option>Demo Request</option>
                  <option>ROI Consultation</option>
                  <option>Proof Day</option>
                </select>
                <textarea placeholder="Tell us about your operations" className="w-full bg-terminal-muted/5 border border-terminal-muted/10 rounded-xl px-5 py-4 focus:border-terminal-neon outline-none h-32"></textarea>
                <button className="w-full py-5 bg-terminal-neon text-terminal-deep font-black rounded-xl hover:scale-[1.02] transition-transform">
                  SUBMIT REQUEST
                </button>
              </form>
            </div>

            <div className="flex flex-col gap-6 px-4">
               <div className="flex items-center gap-5">
                 <div className="w-12 h-12 rounded-xl bg-terminal-neon/10 flex items-center justify-center text-terminal-neon"><Mail /></div>
                 <div>
                   <div className="text-[10px] font-black text-terminal-muted uppercase tracking-widest">General Inquiries</div>
                   <div className="font-bold">hello@terminal-industries.com</div>
                 </div>
               </div>
               <div className="flex items-center gap-5">
                 <div className="w-12 h-12 rounded-xl bg-terminal-neon/10 flex items-center justify-center text-terminal-neon"><MapPin /></div>
                 <div>
                   <div className="text-[10px] font-black text-terminal-muted uppercase tracking-widest">Global HQ</div>
                   <div className="font-bold">San Francisco • Austin • London</div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-terminal-deep dark:bg-terminal-deep light:bg-slate-100 border-t border-terminal-muted/10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-terminal-neon rounded-xl flex items-center justify-center font-black text-terminal-deep text-xl">T</div>
              <span className="text-3xl font-black font-heading tracking-tighter uppercase">Terminal</span>
            </div>
            
            <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-terminal-muted">
              <a href="#" className="hover:text-terminal-neon transition-colors">Privacy</a>
              <a href="#" className="hover:text-terminal-neon transition-colors">Terms</a>
              <a href="#" className="hover:text-terminal-neon transition-colors">Security</a>
              <a href="#" className="hover:text-terminal-neon transition-colors">Compliance</a>
            </div>

            <div className="flex gap-4">
               <a href="#" className="p-3 rounded-xl bg-terminal-muted/5 hover:bg-terminal-neon/10 transition-colors">
                 <Linkedin className="w-5 h-5" />
               </a>
               <a href="#" className="p-3 rounded-xl bg-terminal-muted/5 hover:bg-terminal-neon/10 transition-colors">
                 <Globe className="w-5 h-5" />
               </a>
            </div>
          </div>
          
          <div className="mt-16 pt-10 border-t border-terminal-muted/5 flex flex-col md:flex-row justify-between items-center text-[10px] text-terminal-muted font-bold uppercase tracking-[0.3em]">
             <div>© 2024 Terminal Industries Inc.</div>
             <div className="flex items-center gap-3 mt-4 md:mt-0">
               <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
               AI-Engine Version 4.2.0 - Active
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

// HPI 1.7-G
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  Upload, 
  FileText, 
  Cpu, 
  Scan, 
  Edit, 
  Download, 
  ArrowRight, 
  Terminal, 
  Layers, 
  Zap,
  ChevronRight
} from 'lucide-react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { Image } from '@/components/ui/image';

// --- Types & Interfaces ---

interface FeatureNode {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
}

interface ProcessStep {
  id: string;
  phase: string;
  title: string;
  description: string;
  icon: React.ElementType;
}

// --- Canonical Data Sources ---

const FEATURES_DATA: FeatureNode[] = [
  {
    id: 'F-01',
    title: 'PDF Ingestion Protocol',
    description: 'Seamlessly upload existing resume artifacts in PDF format for immediate parsing and analysis.',
    icon: Upload,
    color: 'text-primary'
  },
  {
    id: 'F-02',
    title: 'Neural Extraction',
    description: 'Automated extraction of identity, contact vectors, skills matrix, and educational history.',
    icon: Scan,
    color: 'text-accent-teal'
  },
  {
    id: 'F-03',
    title: 'Manual Override',
    description: 'Fine-tune extracted data points or construct a new profile from zero-state with full editorial control.',
    icon: Edit,
    color: 'text-accent-purple'
  },
  {
    id: 'F-04',
    title: 'Holographic Templates',
    description: 'Select from a library of professionally architected, futuristic resume layouts.',
    icon: Layers,
    color: 'text-primary'
  },
  {
    id: 'F-05',
    title: 'Real-time Rendering',
    description: 'Instant visual feedback loop. See your career narrative evolve as you modify the data stream.',
    icon: Zap,
    color: 'text-accent-teal'
  },
  {
    id: 'F-06',
    title: 'Binary Export',
    description: 'Compile and download your polished resume artifact, ready for deployment to recruitment systems.',
    icon: Download,
    color: 'text-accent-purple'
  }
];

const PROCESS_STEPS: ProcessStep[] = [
  {
    id: '01',
    phase: 'INITIALIZATION',
    title: 'Upload Artifact',
    description: 'Drag and drop your existing PDF. The system accepts the file and prepares the parsing engine.',
    icon: Upload
  },
  {
    id: '02',
    phase: 'PROCESSING',
    title: 'Data Extraction',
    description: 'Our rule-based algorithms scan the document structure, identifying key entities and separating signal from noise.',
    icon: Cpu
  },
  {
    id: '03',
    phase: 'REFINEMENT',
    title: 'Edit & Architect',
    description: 'Review the parsed data. Correct anomalies, expand on achievements, and select your visual interface (template).',
    icon: Terminal
  },
  {
    id: '04',
    phase: 'DEPLOYMENT',
    title: 'Export Final Build',
    description: 'Generate the high-fidelity PDF. Your professional profile is now ready for transmission.',
    icon: Download
  }
];

// --- Components ---

const NoiseOverlay = () => (
  <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03] mix-blend-overlay">
    <div 
      className="w-full h-full"
      style={{ 
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat'
      }} 
    />
  </div>
);

const GridBackground = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    <div 
      className="absolute inset-0 opacity-[0.08]"
      style={{
        backgroundImage: `
          linear-gradient(to right, #00FFFF 1px, transparent 1px),
          linear-gradient(to bottom, #00FFFF 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        maskImage: 'linear-gradient(to bottom, black 40%, transparent 100%)'
      }}
    />
  </div>
);

const Marquee = () => {
  return (
    <div className="w-full bg-primary/5 border-y border-primary/20 overflow-hidden py-3 relative z-20">
      <motion.div 
        className="flex whitespace-nowrap font-paragraph text-xs text-primary/70 tracking-[0.2em]"
        animate={{ x: [0, -1000] }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
      >
        {Array(10).fill("SYSTEM READY // PARSING ENGINE ONLINE // TEMPLATES LOADED // WAITING FOR INPUT // ").map((text, i) => (
          <span key={i} className="mx-4">{text}</span>
        ))}
      </motion.div>
    </div>
  );
};

const HeroSection = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center overflow-hidden pt-20">
      <GridBackground />
      
      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-0 w-[50vw] h-[50vw] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div 
            className="lg:col-span-7 space-y-8"
            style={{ y: y1, opacity }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-primary/30 rounded-full bg-primary/5 backdrop-blur-sm">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="font-paragraph text-xs text-primary tracking-widest uppercase">System V.2.0 Online</span>
            </div>

            <h1 className="font-heading text-6xl md:text-8xl font-bold leading-[0.9] tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50">
              RESUME <br />
              <span className="text-primary outline-text">ARCHITECT</span>
            </h1>

            <p className="font-paragraph text-lg md:text-xl text-foreground/60 max-w-2xl leading-relaxed border-l-2 border-primary/30 pl-6">
              Transform raw career data into high-fidelity professional artifacts. 
              Advanced parsing algorithms meet futuristic design systems.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 pt-4">
              <Link to="/upload" className="group">
                <button className="relative px-8 py-4 bg-primary text-primary-foreground font-paragraph font-bold text-sm tracking-wider uppercase overflow-hidden group-hover:shadow-[0_0_40px_-10px_rgba(0,255,255,0.5)] transition-all duration-300 clip-path-button">
                  <span className="relative z-10 flex items-center gap-3">
                    <Upload className="w-5 h-5" />
                    Initialize Upload
                  </span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </button>
              </Link>

              <Link to="/builder" className="group">
                <button className="relative px-8 py-4 bg-transparent border border-primary/50 text-primary font-paragraph font-bold text-sm tracking-wider uppercase overflow-hidden hover:bg-primary/5 transition-all duration-300 clip-path-button">
                  <span className="relative z-10 flex items-center gap-3">
                    <Terminal className="w-5 h-5" />
                    Manual Override
                  </span>
                </button>
              </Link>
            </div>
          </motion.div>

          {/* Visual Element */}
          <motion.div 
            className="lg:col-span-5 relative hidden lg:block"
            style={{ y: y2 }}
          >
            <div className="relative w-full aspect-[4/5] border border-primary/20 bg-background/50 backdrop-blur-sm p-2">
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary" />
              
              <div className="w-full h-full overflow-hidden relative group">
                <Image 
                  src="https://static.wixstatic.com/media/83883b_68f7133db5ae4834a90122fc50d56fa4~mv2.png?originWidth=768&originHeight=960" 
                  alt="Resume Schematic" 
                  className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                
                {/* Floating UI Elements */}
                <motion.div 
                  className="absolute top-10 right-10 bg-black/80 border border-accent-teal/50 p-4 backdrop-blur-md"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-2 h-2 bg-accent-teal rounded-full" />
                    <span className="font-paragraph text-xs text-accent-teal">PARSING...</span>
                  </div>
                  <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-accent-teal"
                      animate={{ width: ["0%", "100%"] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const StickyProcessSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section ref={containerRef} className="relative w-full bg-background border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row">
          
          {/* Sticky Sidebar */}
          <div className="lg:w-1/3 lg:h-screen sticky top-0 flex flex-col justify-center py-20 lg:py-0 z-10">
            <div className="space-y-6">
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-white">
                Execution <br />
                <span className="text-accent-purple">Sequence</span>
              </h2>
              <p className="font-paragraph text-foreground/60 max-w-xs">
                Follow the protocol to generate your professional identity artifact.
              </p>
              
              {/* Progress Indicator */}
              <div className="hidden lg:block w-full bg-white/5 h-1 mt-8 relative overflow-hidden">
                <motion.div 
                  className="absolute top-0 left-0 h-full bg-accent-purple"
                  style={{ scaleX: scrollYProgress, transformOrigin: "left" }}
                />
              </div>
            </div>
          </div>

          {/* Scrolling Content */}
          <div className="lg:w-2/3 py-20 lg:py-32 space-y-32">
            {PROCESS_STEPS.map((step, index) => (
              <ProcessCard key={step.id} step={step} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ProcessCard = ({ step, index }: { step: ProcessStep; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-20% 0px -20% 0px", once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
      transition={{ duration: 0.8, delay: 0.1 }}
      className="relative group"
    >
      <div className="absolute -left-4 -top-4 font-heading text-8xl font-bold text-white/5 select-none z-0">
        {step.id}
      </div>
      
      <div className="relative z-10 bg-glassmorphism-overlay backdrop-blur-xl border border-white/10 p-8 md:p-12 hover:border-accent-purple/50 transition-colors duration-500">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="w-16 h-16 bg-accent-purple/10 flex items-center justify-center border border-accent-purple/20 group-hover:bg-accent-purple/20 transition-colors">
            <step.icon className="w-8 h-8 text-accent-purple" />
          </div>
          
          <div className="space-y-4">
            <div className="font-paragraph text-xs text-accent-purple tracking-widest uppercase">
              Phase: {step.phase}
            </div>
            <h3 className="font-heading text-3xl font-bold text-white">
              {step.title}
            </h3>
            <p className="font-paragraph text-foreground/70 leading-relaxed max-w-lg">
              {step.description}
            </p>
          </div>
        </div>

        {/* Corner Accents */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/30" />
        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/30" />
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/30" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/30" />
      </div>
    </motion.div>
  );
};

const FeatureGrid = () => {
  return (
    <section className="w-full py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background opacity-20" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <h2 className="font-heading text-4xl md:text-6xl font-bold mb-6">
            Core <span className="text-primary">Modules</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES_DATA.map((feature, idx) => (
            <FeatureCard key={feature.id} feature={feature} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

const FeatureCard = ({ feature, index }: { feature: FeatureNode; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative h-full"
    >
      <div className="h-full bg-background border border-white/10 p-8 hover:border-primary/50 transition-all duration-300 flex flex-col">
        <div className="flex justify-between items-start mb-6">
          <feature.icon className={`w-10 h-10 ${feature.color} stroke-1`} />
          <span className="font-paragraph text-xs text-white/20">{feature.id}</span>
        </div>
        
        <h3 className="font-heading text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
          {feature.title}
        </h3>
        
        <p className="font-paragraph text-sm text-foreground/60 leading-relaxed flex-grow">
          {feature.description}
        </p>

        <div className="mt-6 pt-6 border-t border-white/5 flex items-center gap-2 text-xs font-paragraph text-white/40 group-hover:text-primary transition-colors">
          <span className="uppercase tracking-wider">Status: Active</span>
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
        </div>
      </div>
    </motion.div>
  );
};

const VisualBreather = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.1, 1]);

  return (
    <section ref={ref} className="w-full h-[80vh] relative overflow-hidden flex items-center justify-center">
      <motion.div 
        className="absolute inset-0 w-full h-[120%]"
        style={{ y, scale }}
      >
        <Image 
          src="https://static.wixstatic.com/media/83883b_5c60c5b3ffe14ea0bc0e50b67547b054~mv2.png?originWidth=1152&originHeight=768" 
          alt="Abstract Data Visualization" 
          className="w-full h-full object-cover opacity-40 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background" />
        <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
      </motion.div>

      <div className="relative z-10 text-center space-y-8 p-8 border border-white/10 bg-black/40 backdrop-blur-md max-w-3xl mx-4">
        <Cpu className="w-16 h-16 text-white mx-auto opacity-80" />
        <h2 className="font-heading text-4xl md:text-6xl font-bold text-white leading-tight">
          "The interface between <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent-teal">human potential</span> and digital reality."
        </h2>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  return (
    <section className="w-full py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-white/5 to-transparent border border-white/10 p-12 md:p-24 text-center relative overflow-hidden group">
          
          {/* Animated Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] group-hover:bg-primary/20 transition-colors duration-700" />

          <div className="relative z-10 space-y-10">
            <h2 className="font-heading text-5xl md:text-7xl font-bold text-white">
              SYSTEM <span className="text-primary">READY</span>
            </h2>
            <p className="font-paragraph text-xl text-foreground/70 max-w-2xl mx-auto">
              Initiate the sequence. Build your future with precision tools designed for the modern professional landscape.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link to="/upload">
                <button className="px-10 py-5 bg-white text-black font-paragraph font-bold text-lg uppercase tracking-wider hover:bg-primary hover:scale-105 transition-all duration-300">
                  Start Parsing
                </button>
              </Link>
              <Link to="/builder">
                <button className="px-10 py-5 bg-transparent border border-white/30 text-white font-paragraph font-bold text-lg uppercase tracking-wider hover:bg-white/10 hover:border-white transition-all duration-300">
                  Manual Build
                </button>
              </Link>
            </div>
          </div>

          {/* Decorative Grid Lines */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute top-0 left-1/4 w-px h-full bg-white/20" />
            <div className="absolute top-0 right-1/4 w-px h-full bg-white/20" />
            <div className="absolute top-1/2 left-0 w-full h-px bg-white/20" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-paragraph selection:bg-primary selection:text-black overflow-x-hidden">
      <style>{`
        .clip-path-button {
          clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);
        }
        .outline-text {
          -webkit-text-stroke: 1px rgba(0, 255, 255, 0.3);
          color: transparent;
        }
      `}</style>
      
      <NoiseOverlay />
      
      <main className="relative w-full max-w-[120rem] mx-auto">
        <HeroSection />
        <Marquee />
        <StickyProcessSection />
        <VisualBreather />
        <FeatureGrid />
        <FinalCTA />
      </main>
    </div>
  );
}

import React, { useState, useEffect, useCallback } from 'react';
import { CheckCircle, ShieldCheck, Zap, ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    tag: "Market Authorization",
    title: "World-Class Market Authorization & Product Licensing",
    description: "Streamlined electronic product registration for pharmaceutical, food, and cosmetic products following international GBT standards.",
    accent: "text-emerald-400",
    bgClass: "from-[#004d2c]/90 to-[#006633]/80",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=2000",
    pattern: "radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px)"
  },
  {
    tag: "Risk-based GMP Inspection",
    title: "Standardized Risk-Based GMP Inspection Management",
    description: "Digital scheduling and execution of Good Manufacturing Practice audits to ensure global quality compliance across manufacturing sites.",
    accent: "text-blue-400",
    bgClass: "from-[#003d22]/90 to-[#00552b]/80",
    image: "https://images.unsplash.com/photo-1532187875605-183823247322?auto=format&fit=crop&q=80&w=2000",
    pattern: "linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)"
  },
  {
    tag: "Laboratory Analysis",
    title: "Integrated Laboratory Analysis & Testing Workflows",
    description: "High-precision laboratory sample tracking and automated analysis reporting integrated with NAFDAC's national lab network.",
    accent: "text-amber-400",
    bgClass: "from-[#002d18]/90 to-[#004d2c]/80",
    image: "https://images.unsplash.com/photo-1576086213369-97a306dca664?auto=format&fit=crop&q=80&w=2000",
    pattern: "repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.05) 0px, rgba(255, 255, 255, 0.05) 2px, transparent 2px, transparent 10px)"
  },
  {
    tag: "Post Marketing",
    title: "Comprehensive Post-Marketing Quality Surveillance",
    description: "Continuous monitoring of registered products in the market to ensure sustained quality, safety, and regulatory compliance.",
    accent: "text-rose-400",
    bgClass: "from-[#00331a]/90 to-[#004d2c]/80",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=2000",
    pattern: "radial-gradient(rgba(255, 255, 255, 0.08) 1.5px, transparent 1.5px)"
  },
  {
    tag: "Pharmacovigilance",
    title: "Advanced Pharmacovigilance & Drug Safety Monitoring",
    description: "Robust ADR reporting and signal detection systems to identify and evaluate safety concerns throughout the product lifecycle.",
    accent: "text-indigo-400",
    bgClass: "from-[#002b16]/95 to-[#004020]/90",
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbbb88?auto=format&fit=crop&q=80&w=2000",
    pattern: "linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px)"
  },
  {
    tag: "Clinical Trial",
    title: "Ethical Clinical Trial Authorization & Monitoring",
    description: "Streamlined ethical review, authorization, and inspection of clinical trials to safeguard trial participants and research integrity.",
    accent: "text-cyan-400",
    bgClass: "from-[#001d0f]/95 to-[#00331a]/90",
    image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&q=80&w=2000",
    pattern: "repeating-linear-gradient(-45deg, rgba(255, 255, 255, 0.04) 0px, rgba(255, 255, 255, 0.04) 1px, transparent 1px, transparent 8px)"
  }
];

const AUTO_PLAY_INTERVAL = 8000;

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    setProgress(0);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
    setProgress(0);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    
    const interval = 50;
    const increment = (interval / AUTO_PLAY_INTERVAL) * 100;
    
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          nextSlide();
          return 0;
        }
        return prev + increment;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [currentSlide, isPaused, nextSlide]);

  const handleDotClick = (idx: number) => {
    setCurrentSlide(idx);
    setProgress(0);
  };

  return (
    <section 
      className="relative overflow-hidden text-white min-h-[650px] lg:min-h-[750px] flex flex-col"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Layers with Cross-Fade */}
      {SLIDES.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            currentSlide === idx ? 'opacity-100 z-0' : 'opacity-0 -z-10'
          }`}
        >
          <div 
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[12000ms] ease-linear ${
              currentSlide === idx ? 'scale-110' : 'scale-100'
            }`}
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          <div className={`absolute inset-0 bg-gradient-to-br ${slide.bgClass} mix-blend-multiply`} />
          <div className="absolute inset-0 bg-black/40" />
          <div 
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{ backgroundImage: slide.pattern, backgroundSize: '30px 30px' }}
          ></div>
        </div>
      ))}
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex-grow flex flex-col justify-center py-16 lg:py-24">
        <div className="max-w-4xl relative min-h-[350px] md:min-h-[400px]">
          {SLIDES.map((slide, idx) => (
            <div 
              key={idx}
              className={`transition-all duration-1000 transform absolute top-0 left-0 w-full ${
                currentSlide === idx 
                ? 'opacity-100 translate-x-0 pointer-events-auto' 
                : 'opacity-0 translate-x-12 pointer-events-none'
              }`}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-xl rounded-full border border-white/20 text-[10px] font-bold mb-6 uppercase tracking-[0.2em] shadow-xl">
                <Zap className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                {slide.tag}
              </div>
              
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 leading-[1.1] drop-shadow-2xl">
                {slide.title.split(slide.tag).map((part, i) => (
                  <React.Fragment key={i}>
                    {part}
                    {i === 0 && slide.title.includes(slide.tag) && (
                      <span className={`${slide.accent} block md:inline`}>{slide.tag}</span>
                    )}
                  </React.Fragment>
                ))}
                {!slide.title.includes(slide.tag) && slide.title}
              </h1>
              
              <p className="text-base md:text-lg lg:text-xl text-white/80 mb-10 leading-relaxed max-w-2xl font-medium drop-shadow-md">
                {slide.description}
              </p>

              <div className="flex flex-wrap gap-4 md:gap-6 mb-4">
                <button className="flex-1 md:flex-none px-7 md:px-9 py-3.5 bg-white text-nafdac-green font-black rounded-xl shadow-2xl hover:bg-emerald-50 transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-2 text-base">
                  Submit Application
                </button>
                <button className="flex-1 md:flex-none px-7 md:px-9 py-3.5 bg-white/5 backdrop-blur-md text-white border-2 border-white/20 font-black rounded-xl hover:bg-white/10 transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center text-base">
                  Track Status
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="hidden sm:flex flex-wrap items-center gap-10 mt-10 pt-8 border-t border-white/10">
          <div className="flex items-center gap-3 group">
            <div className="p-1.5 bg-emerald-500/20 rounded-lg backdrop-blur-sm border border-emerald-500/30">
              <CheckCircle className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] font-black uppercase tracking-widest text-emerald-100/50">Certification</span>
              <span className="text-xs font-bold text-white/90">WHO GBT Aligned</span>
            </div>
          </div>
          <div className="flex items-center gap-3 group">
            <div className="p-1.5 bg-blue-500/20 rounded-lg backdrop-blur-sm border border-blue-500/30">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] font-black uppercase tracking-widest text-emerald-100/50">Compliance</span>
              <span className="text-xs font-bold text-white/90">PIC/S Global Standard</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 lg:left-auto lg:right-16 lg:translate-x-0 flex flex-col lg:flex-row items-center gap-5 lg:gap-10 z-20 w-[90%] lg:w-auto">
        <div className="flex gap-2 lg:gap-4 order-2 lg:order-1">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => handleDotClick(idx)}
              className="group relative flex flex-col items-center lg:items-start py-2"
              aria-label={`Go to slide ${idx + 1}`}
            >
              <div className="w-7 lg:w-10 h-[3px] bg-white/20 rounded-full overflow-hidden backdrop-blur-sm shadow-inner transition-all duration-300 group-hover:bg-white/40">
                <div 
                  className={`h-full bg-white transition-none`}
                  style={{ width: currentSlide === idx ? `${progress}%` : '0%' }}
                />
              </div>
            </button>
          ))}
        </div>
        
        <div className="flex items-center gap-1.5 p-1.5 bg-black/30 backdrop-blur-2xl rounded-2xl border border-white/20 shadow-2xl order-1 lg:order-2">
          <button 
            onClick={prevSlide}
            className="p-2 lg:p-3 hover:bg-white/10 rounded-full transition-all active:scale-90"
          >
            <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
          </button>
          
          <div className="px-3 border-l border-r border-white/10 flex flex-col items-center min-w-[60px]">
            <span className="text-xs font-black text-white">{currentSlide + 1} / {SLIDES.length}</span>
          </div>

          <button 
            onClick={nextSlide}
            className="p-2 lg:p-3 hover:bg-white/10 rounded-full transition-all active:scale-90"
          >
            <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
          </button>
        </div>
      </div>

      <div className="absolute top-[-25%] left-[-15%] w-[70%] h-[70%] bg-emerald-500/10 rounded-full blur-[160px] pointer-events-none animate-pulse duration-[5000ms]"></div>
      <div className="absolute bottom-[-15%] right-[-10%] w-[40%] h-[40%] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none"></div>
    </section>
  );
};

export default Hero;

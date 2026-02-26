import { useEffect, useRef } from 'react';
import { Code2, Globe, Cpu } from 'lucide-react';

interface SlideProps {
  isActive: boolean;
}

export default function SlideIntro({ isActive }: SlideProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isActive && containerRef.current) {
      const reveals = containerRef.current.querySelectorAll('.reveal');
      reveals.forEach((el, i) => {
        setTimeout(() => el.classList.add('active'), i * 150);
      });
    }
  }, [isActive]);

  return (
    <div ref={containerRef} className="w-full max-w-6xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        {/* Left Content */}
        <div className="space-y-8">
          {/* Badge */}
          <div className="reveal">
            <span className="badge badge-info">
              <Code2 size={14} />
              Desarrollo de Software
            </span>
          </div>

          {/* Title */}
          <div className="space-y-4">
            <h1 className="reveal text-5xl lg:text-7xl font-bold leading-tight">
              <span className="gradient-text">Plan de Proyecto</span>
              <br />
              <span className="text-white">de Software</span>
            </h1>
            <div className="reveal stagger-1 h-1 w-32 bg-gradient-to-r from-[#00f0ff] to-[#b829f7] rounded-full" />
          </div>

          {/* Subtitle */}
          <p className="reveal stagger-2 text-xl text-white/70 leading-relaxed">
            Sistema Web Corporativo y de Reclutamiento
            <br />
            <span className="text-[#00f0ff] font-semibold">"Software Excellence"</span>
          </p>

          {/* Info Cards */}
          <div className="reveal stagger-3 grid grid-cols-2 gap-4">
            <div className="glass-card p-4 space-y-2">
              <Globe className="text-[#00f0ff]" size={24} />
              <p className="text-sm text-white/60">Cliente</p>
              <p className="font-semibold text-white">SW Excellence</p>
            </div>
            <div className="glass-card p-4 space-y-2">
              <Cpu className="text-[#b829f7]" size={24} />
              <p className="text-sm text-white/60">Estándar</p>
              <p className="font-semibold text-white">ISO/IEC 29110 + SCRUM</p>
            </div>
          </div>

          {/* Date & Location */}
          <div className="reveal stagger-4 flex items-center gap-6 text-white/50 text-sm">
            <span>Febrero 2026</span>
            <span className="w-1 h-1 rounded-full bg-[#00f0ff]" />
            <span>Víctor Rosales, Zacatecas</span>
          </div>
        </div>

        {/* Right Image */}
        <div className="reveal stagger-2 relative">
          <div className="relative rounded-2xl overflow-hidden animated-border">
            <img
              src="/slide-intro.jpg"
              alt="Software Development"
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />
          </div>
          
          {/* Floating Stats */}
          <div className="absolute -bottom-4 -left-4 glass-card p-4 space-y-1">
            <p className="text-3xl font-bold text-[#00f0ff]">6</p>
            <p className="text-xs text-white/60">Semanas de desarrollo</p>
          </div>
          
          <div className="absolute -top-4 -right-4 glass-card p-4 space-y-1">
            <p className="text-3xl font-bold text-[#b829f7]">3</p>
            <p className="text-xs text-white/60">Sprints ágiles</p>
          </div>
        </div>
      </div>
    </div>
  );
}

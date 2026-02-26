import { useEffect, useRef } from 'react';
import { Target, Lightbulb, TrendingUp, Users } from 'lucide-react';

interface SlideProps {
  isActive: boolean;
}

const features = [
  {
    icon: Target,
    title: 'Portafolio de Evidencias',
    desc: 'Galería fotográfica de trabajos realizados',
    color: '#00f0ff',
  },
  {
    icon: Users,
    title: 'Validación Comercial',
    desc: 'Sección de clientes actuales',
    color: '#b829f7',
  },
  {
    icon: Lightbulb,
    title: 'Gestión de Talento',
    desc: 'Módulo de reclutamiento activo',
    color: '#00ff88',
  },
  {
    icon: TrendingUp,
    title: 'Canales de Comunicación',
    desc: 'Formularios y WhatsApp integrado',
    color: '#ff6600',
  },
];

export default function SlideContexto({ isActive }: SlideProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isActive && containerRef.current) {
      const reveals = containerRef.current.querySelectorAll('.reveal');
      reveals.forEach((el, i) => {
        setTimeout(() => el.classList.add('active'), i * 100);
      });
    }
  }, [isActive]);

  return (
    <div ref={containerRef} className="w-full max-w-6xl mx-auto">
      <div className="space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="reveal">
            <span className="badge badge-info">Introducción</span>
          </div>
          <h2 className="reveal stagger-1 text-4xl lg:text-5xl font-bold">
            <span className="gradient-text">Contexto del Proyecto</span>
          </h2>
          <p className="reveal stagger-2 text-lg text-white/70 max-w-3xl mx-auto">
            Iniciativa estratégica para formalizar la identidad digital de SW Safety Excellence,
            cumpliendo con estándares de licitación y aportando valor real al negocio.
          </p>
        </div>

        {/* Objective Card */}
        <div className="reveal stagger-3 glass-card animated-border">
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#00f0ff]/20 to-[#b829f7]/20 flex items-center justify-center flex-shrink-0">
              <Target className="text-[#00f0ff]" size={32} />
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-white">Objetivo Principal</h3>
              <p className="text-white/70 leading-relaxed">
                Proyectar una imagen profesional ante el público general y socios comerciales,
                comunicando el <span className="text-[#00f0ff] font-semibold">"Currículum de la empresa"</span> con una interfaz moderna y accesible,
                detallando Misión, Visión y Valores que rigen a la compañía.
              </p>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="reveal stagger-4 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass-card group hover:scale-105 transition-all duration-300 space-y-4"
              style={{ 
                borderColor: `${feature.color}30`,
                boxShadow: `0 0 20px ${feature.color}10`
              }}
            >
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{ background: `${feature.color}20` }}
              >
                <feature.icon size={24} style={{ color: feature.color }} />
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">{feature.title}</h4>
                <p className="text-sm text-white/60">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Methodology Tags */}
        <div className="reveal stagger-5 flex flex-wrap justify-center gap-3">
          {['Design Thinking', 'Lean', 'Agile (SCRUM)', 'ISO/IEC 29110'].map((tag, i) => (
            <span
              key={i}
              className="px-4 py-2 rounded-full text-sm font-medium bg-white/5 border border-white/10 text-white/70 hover:border-[#00f0ff]/50 hover:text-[#00f0ff] transition-all duration-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

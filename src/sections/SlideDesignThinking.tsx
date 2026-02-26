import { useEffect, useRef } from 'react';
import { Heart, Compass, Lightbulb, Box, TestTube } from 'lucide-react';

interface SlideProps {
  isActive: boolean;
}

const phases = [
  {
    icon: Heart,
    title: 'Empatizar',
    subtitle: 'Diagnosticar',
    desc: 'Entrevistas con el Director y encuestas a clientes/candidatos para comprender fricciones.',
    findings: [
      'Clientes exigen portafolio comprobable',
      'CVs se pierden en WhatsApp',
      'Pérdida de puntos en licitaciones',
    ],
    color: '#ff00aa',
  },
  {
    icon: Compass,
    title: 'Definir',
    subtitle: 'Establecer Rumbo',
    desc: 'Transformar hallazgos en Problem Statement y preguntas HMW accionables.',
    findings: [
      'POV: Necesidad de verificación rápida',
      'HMW: Centralizar exhibición de proyectos',
      'HMW: Optimizar recepción de CVs',
    ],
    color: '#00f0ff',
  },
  {
    icon: Lightbulb,
    title: 'Idear',
    subtitle: 'Explorar Futuros',
    desc: 'Pensamiento divergente para generar opciones y priorizar por valor/costo.',
    findings: [
      'LinkedIn, PDF interactivo, Web App',
      'Selección: Web App con Next.js',
      'Dominio propio: swexcellence.com',
    ],
    color: '#b829f7',
  },
  {
    icon: Box,
    title: 'Prototipar',
    subtitle: 'Pilotos',
    desc: 'Wireframes de media fidelidad en Figma para validar la solución.',
    findings: [
      'Hero con eslogan',
      'Sección de Galería',
      'Módulo de 2 Vacantes',
    ],
    color: '#00ff88',
  },
  {
    icon: TestTube,
    title: 'Probar',
    subtitle: 'Validar',
    desc: 'Sesiones de 30 min con Director y clientes para iterar mejoras.',
    findings: [
      'Feedback: Botón WhatsApp no destacaba',
      'Mejora: Cambiar a verde brillante',
      'Iteración aplicada al backlog',
    ],
    color: '#ff6600',
  },
];

export default function SlideDesignThinking({ isActive }: SlideProps) {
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
    <div ref={containerRef} className="w-full max-w-7xl mx-auto">
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="reveal">
            <span className="badge badge-info">Enfoque de Descubrimiento</span>
          </div>
          <h2 className="reveal stagger-1 text-4xl lg:text-5xl font-bold">
            <span className="gradient-text">Design Thinking</span>
          </h2>
          <p className="reveal stagger-2 text-white/60">
            Ciclo completo para comprender el entorno, definir retos y validar la propuesta de valor
          </p>
        </div>

        {/* Phases */}
        <div className="reveal stagger-3 grid lg:grid-cols-5 gap-4">
          {phases.map((phase, index) => (
            <div
              key={index}
              className="glass-card group relative overflow-hidden"
              style={{ 
                borderColor: `${phase.color}30`,
              }}
            >
              {/* Glow Effect */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ 
                  background: `radial-gradient(circle at 50% 0%, ${phase.color}20, transparent 70%)`
                }}
              />
              
              <div className="relative space-y-4">
                {/* Icon & Number */}
                <div className="flex items-center justify-between">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                    style={{ background: `${phase.color}20` }}
                  >
                    <phase.icon size={24} style={{ color: phase.color }} />
                  </div>
                  <span 
                    className="text-4xl font-bold opacity-20"
                    style={{ color: phase.color }}
                  >
                    0{index + 1}
                  </span>
                </div>

                {/* Title */}
                <div>
                  <h3 className="text-lg font-bold text-white">{phase.title}</h3>
                  <p className="text-xs uppercase tracking-wider" style={{ color: phase.color }}>
                    {phase.subtitle}
                  </p>
                </div>

                {/* Description */}
                <p className="text-sm text-white/60 leading-relaxed">
                  {phase.desc}
                </p>

                {/* Findings */}
                <ul className="space-y-1.5">
                  {phase.findings.map((finding, i) => (
                    <li 
                      key={i} 
                      className="text-xs text-white/50 flex items-start gap-2"
                    >
                      <span style={{ color: phase.color }}>→</span>
                      {finding}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Image */}
        <div className="reveal stagger-4 relative rounded-2xl overflow-hidden h-48">
          <img
            src="/slide-design.jpg"
            alt="Design Thinking Process"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-transparent to-[#0a0a0f]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="glass-card px-8 py-4 text-center">
              <p className="text-lg font-semibold text-white">
                "Antes de codificar, entendimos el problema real"
              </p>
              <p className="text-sm text-white/50 mt-1">
                Design Thinking + Lean + Agile = Solución validada
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useRef } from 'react';
import { Shield, AlertTriangle, AlertCircle, CheckCircle2 } from 'lucide-react';

interface SlideProps {
  isActive: boolean;
}

const risks = [
  {
    id: 'R1',
    name: 'Retraso en propagación de DNS (Namecheap)',
    probability: 'Media',
    impact: 'Alto',
    strategy: 'Realizar cambios de DNS 48 horas antes de la entrega final',
    color: '#ff6600',
    icon: AlertTriangle,
  },
  {
    id: 'R2',
    name: 'Fallo en envío de correos desde el formulario',
    probability: 'Alta',
    impact: 'Alto',
    strategy: 'Implementar validación en cliente y servidor; usar servicio SMTP robusto',
    color: '#ff00aa',
    icon: AlertCircle,
  },
  {
    id: 'R3',
    name: 'Cambios de diseño no solicitados',
    probability: 'Media',
    impact: 'Medio',
    strategy: 'Congelar requerimientos al inicio de cada Sprint (Scrum)',
    color: '#00f0ff',
    icon: Shield,
  },
];

const getProbabilityColor = (prob: string) => {
  switch (prob) {
    case 'Alta': return '#ff00aa';
    case 'Media': return '#ff6600';
    default: return '#00f0ff';
  }
};

const getImpactColor = (impact: string) => {
  switch (impact) {
    case 'Alto': return '#ff00aa';
    case 'Medio': return '#ff6600';
    default: return '#00ff88';
  }
};

export default function SlideRiesgos({ isActive }: SlideProps) {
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
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Left Content */}
        <div className="space-y-6">
          {/* Header */}
          <div className="space-y-3">
            <div className="reveal">
              <span className="badge badge-warning">
                <Shield size={14} />
                Gestión de Riesgos
              </span>
            </div>
            <h2 className="reveal stagger-1 text-4xl lg:text-5xl font-bold">
              <span className="gradient-text">Mitigación de Riesgos</span>
            </h2>
            <p className="reveal stagger-2 text-white/70">
              Identificación proactiva de riesgos con estrategias de mitigación 
              para garantizar la entrega exitosa del proyecto.
            </p>
          </div>

          {/* Risk Cards */}
          <div className="reveal stagger-3 space-y-4">
            {risks.map((risk, index) => (
              <div
                key={index}
                className="glass-card group"
                style={{ borderColor: `${risk.color}30` }}
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: `${risk.color}20` }}
                  >
                    <risk.icon size={24} style={{ color: risk.color }} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3">
                      <span 
                        className="font-mono text-sm font-bold"
                        style={{ color: risk.color }}
                      >
                        {risk.id}
                      </span>
                      <h3 className="font-semibold text-white">{risk.name}</h3>
                    </div>

                    {/* Probability & Impact */}
                    <div className="flex gap-4">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-white/40">Probabilidad:</span>
                        <span 
                          className="text-xs font-semibold px-2 py-0.5 rounded-full"
                          style={{ 
                            background: `${getProbabilityColor(risk.probability)}20`,
                            color: getProbabilityColor(risk.probability)
                          }}
                        >
                          {risk.probability}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-white/40">Impacto:</span>
                        <span 
                          className="text-xs font-semibold px-2 py-0.5 rounded-full"
                          style={{ 
                            background: `${getImpactColor(risk.impact)}20`,
                            color: getImpactColor(risk.impact)
                          }}
                        >
                          {risk.impact}
                        </span>
                      </div>
                    </div>

                    {/* Strategy */}
                    <div 
                      className="p-3 rounded-lg flex items-start gap-2"
                      style={{ background: `${risk.color}10` }}
                    >
                      <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0" style={{ color: risk.color }} />
                      <p className="text-sm text-white/70">{risk.strategy}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image & Stats */}
        <div className="space-y-6">
          <div className="reveal stagger-2 relative rounded-2xl overflow-hidden animated-border">
            <img
              src="/slide-riesgos.jpg"
              alt="Risk Management"
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />
          </div>

          {/* Risk Matrix Summary */}
          <div className="reveal stagger-4 glass-card">
            <h3 className="text-lg font-semibold text-white mb-4">Matriz de Riesgos</h3>
            <div className="grid grid-cols-3 gap-2 text-center text-sm">
              <div className="p-2 rounded bg-white/5 text-white/40">Probabilidad \ Impacto</div>
              <div className="p-2 rounded bg-[#00ff88]/20 text-[#00ff88]">Bajo</div>
              <div className="p-2 rounded bg-[#ff6600]/20 text-[#ff6600]">Medio</div>
              <div className="p-2 rounded bg-[#ff00aa]/20 text-[#ff00aa]">Alto</div>
              
              <div className="p-2 rounded bg-[#ff6600]/20 text-[#ff6600]">Media</div>
              <div className="p-2 rounded bg-white/5"></div>
              <div className="p-2 rounded bg-[#ff6600]/30 text-white text-xs flex items-center justify-center">R1</div>
              <div className="p-2 rounded bg-[#ff00aa]/30 text-white text-xs flex items-center justify-center">R3</div>
              
              <div className="p-2 rounded bg-[#ff00aa]/20 text-[#ff00aa]">Alta</div>
              <div className="p-2 rounded bg-white/5"></div>
              <div className="p-2 rounded bg-white/5"></div>
              <div className="p-2 rounded bg-[#ff00aa]/40 text-white text-xs flex items-center justify-center font-bold">R2</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

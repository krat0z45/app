import { useEffect, useRef } from 'react';
import { Rocket, Github, Globe, Mail, CheckCircle2, ExternalLink } from 'lucide-react';

interface SlideProps {
  isActive: boolean;
}

const evidences = [
  {
    icon: Github,
    title: 'Repositorio GitHub',
    desc: 'swexcellence - Control de versiones completo',
    color: '#b829f7',
  },
  {
    icon: Globe,
    title: 'Dominio en Producción',
    desc: 'swexcellence.com - Sitio 100% operativo',
    color: '#00f0ff',
  },
  {
    icon: Mail,
    title: 'Correo Corporativo',
    desc: 'contacto@swexcellence.com - Namecheap',
    color: '#00ff88',
  },
  {
    icon: Rocket,
    title: 'Web Corporativo',
    desc: 'Portal funcional con todos los módulos',
    color: '#ff6600',
  },
];

const achievements = [
  'Módulo de Galería con 6+ fotografías de obras',
  'Sistema de Vacantes con 2 ofertas activas',
  'Botón WhatsApp integrado y funcional',
  'Formulario de contacto con validación',
  'Dominio corporativo configurado',
  'Correos institucionales activos',
  'SEO optimizado (Meta tags, Open Graph)',
  'Despliegue CI/CD automatizado',
];

export default function SlideDeploy({ isActive }: SlideProps) {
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
            <span className="badge badge-success">
              <Rocket size={14} />
              Entrega Final
            </span>
          </div>
          <h2 className="reveal stagger-1 text-4xl lg:text-6xl font-bold">
            <span className="gradient-text">¡Proyecto Exitoso!</span>
          </h2>
          <p className="reveal stagger-2 text-xl text-white/70 max-w-2xl mx-auto">
            Evidencias de ejecución y despliegue que validan la correcta implementación 
            del ciclo de vida del software
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="reveal stagger-3 grid lg:grid-cols-2 gap-8">
          {/* Left - Image */}
          <div className="relative rounded-2xl overflow-hidden animated-border">
            <img
              src="/slide-deploy.jpg"
              alt="Successful Deployment"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />
            
            {/* Overlay Stats */}
            <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-3">
              <div className="glass-card p-3 text-center">
                <p className="text-2xl font-bold text-[#00f0ff]">6</p>
                <p className="text-xs text-white/60">Semanas</p>
              </div>
              <div className="glass-card p-3 text-center">
                <p className="text-2xl font-bold text-[#00ff88]">100%</p>
                <p className="text-xs text-white/60">Entregado</p>
              </div>
              <div className="glass-card p-3 text-center">
                <p className="text-2xl font-bold text-[#b829f7]">5</p>
                <p className="text-xs text-white/60">Módulos</p>
              </div>
            </div>
          </div>

          {/* Right - Evidences */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-4">Evidencias de Despliegue</h3>
            
            {evidences.map((evidence, index) => (
              <div
                key={index}
                className="glass-card group flex items-center gap-4 hover:scale-[1.02] transition-all duration-300 cursor-pointer"
                style={{ borderColor: `${evidence.color}30` }}
              >
                <div 
                  className="w-14 h-14 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${evidence.color}20` }}
                >
                  <evidence.icon size={28} style={{ color: evidence.color }} />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-white group-hover:text-[#00f0ff] transition-colors">
                    {evidence.title}
                  </h4>
                  <p className="text-sm text-white/60">{evidence.desc}</p>
                </div>
                <ExternalLink size={18} className="text-white/30 group-hover:text-[#00f0ff] transition-colors" />
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="reveal stagger-4 glass-card animated-border">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <CheckCircle2 className="text-[#00ff88]" size={24} />
            Logros del Proyecto
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
            {achievements.map((achievement, index) => (
              <div 
                key={index}
                className="flex items-start gap-2 p-3 rounded-lg bg-white/5 hover:bg-[#00ff88]/10 transition-colors"
              >
                <CheckCircle2 size={16} className="mt-0.5 text-[#00ff88] flex-shrink-0" />
                <span className="text-sm text-white/70">{achievement}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Quote */}
        <div className="reveal stagger-5 text-center">
          <p className="text-2xl font-light text-white/50 italic">
            "Transformando la presencia digital de <span className="text-[#00f0ff] font-semibold">SW Excellence</span>"
          </p>
          <p className="text-sm text-white/30 mt-2">
            Víctor Rosales, Zacatecas - Febrero 2026
          </p>
        </div>
      </div>
    </div>
  );
}

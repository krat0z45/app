import { useEffect, useRef } from 'react';
import { Rocket, Users, Mail, Globe, CheckCircle2 } from 'lucide-react';

interface SlideProps {
  isActive: boolean;
}

const sprints = [
  {
    number: 1,
    title: 'Arquitectura Base e Identidad Corporativa',
    objective: 'Establecer la estructura técnica y publicar información estática de la empresa',
    color: '#00f0ff',
    icon: Rocket,
    stories: [
      'Como cliente, quiero ver la misión y visión de la empresa en la página principal',
    ],
    tasks: [
      'Inicialización del proyecto Next.js + Tailwind CSS',
      'Integración continua: GitHub con Vercel',
      'Desarrollo de componentes globales: Navbar, Footer, Layout',
      'Maquetación de sección "Currículum Empresarial"',
    ],
    deliverable: 'URL de desarrollo (Vercel Preview) funcional',
  },
  {
    number: 2,
    title: 'Módulo de Talento y Contacto',
    objective: 'Implementar interactividad para reclutamiento y captación de clientes',
    color: '#b829f7',
    icon: Users,
    stories: [
      'Como candidato, quiero ver las 2 ofertas laborales disponibles',
      'Como usuario móvil, quiero un botón de WhatsApp para contactar',
    ],
    tasks: [
      'Creación de página /vacantes',
      'Diseño de CardComponent para 2 vacantes específicas',
      'Implementación de formulario de contacto con React Hook Form',
      'Integración de botón flotante con API de WhatsApp',
      'Configuración de API Routes en Next.js',
    ],
    deliverable: 'Sitio web interactivo con formularios funcionando',
  },
  {
    number: 3,
    title: 'Despliegue, Dominio y Correo Corporativo',
    objective: 'Formalizar la presencia digital y entregar el producto final en producción',
    color: '#00ff88',
    icon: Globe,
    stories: [
      'Como empresa, quiero que el sitio sea accesible desde swexcellence.com',
    ],
    tasks: [
      'Compra y configuración de dominio en Namecheap',
      'Configuración de registros DNS apuntando a Vercel',
      'Configuración de correo empresarial',
      'Auditoría SEO y optimización de carga (Lighthouse)',
      'Pruebas de Aceptación del Usuario',
    ],
    deliverable: 'Sitio en Producción 100% operativo + credenciales de correo',
  },
];

export default function SlideSprints({ isActive }: SlideProps) {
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
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="reveal">
            <span className="badge badge-info">
              <Rocket size={14} />
              Metodología Ágil
            </span>
          </div>
          <h2 className="reveal stagger-1 text-4xl lg:text-5xl font-bold">
            <span className="gradient-text">Detalle de Sprints</span>
          </h2>
          <p className="reveal stagger-2 text-white/60">
            Ejecución mediante iteraciones ágiles de SCRUM sobre base ISO/IEC 29110
          </p>
        </div>

        {/* Sprints */}
        <div className="reveal stagger-3 grid lg:grid-cols-3 gap-6">
          {sprints.map((sprint, index) => (
            <div
              key={index}
              className="glass-card group relative overflow-hidden"
              style={{ borderColor: `${sprint.color}30` }}
            >
              {/* Sprint Number Badge */}
              <div 
                className="absolute -right-4 -top-4 w-24 h-24 rounded-full flex items-end justify-start pb-4 pl-5 text-4xl font-bold"
                style={{ 
                  background: `linear-gradient(135deg, ${sprint.color}30, transparent)`,
                  color: sprint.color
                }}
              >
                {sprint.number}
              </div>

              <div className="relative space-y-4">
                {/* Icon & Title */}
                <div className="flex items-center gap-3">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                    style={{ background: `${sprint.color}20` }}
                  >
                    <sprint.icon size={24} style={{ color: sprint.color }} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider" style={{ color: sprint.color }}>
                      Sprint {sprint.number}
                    </p>
                    <h3 className="text-lg font-bold text-white leading-tight">
                      {sprint.title}
                    </h3>
                  </div>
                </div>

                {/* Objective */}
                <p className="text-sm text-white/60 leading-relaxed">
                  {sprint.objective}
                </p>

                {/* User Stories */}
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-wider text-white/40">Historias de Usuario</p>
                  {sprint.stories.map((story, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0" style={{ color: sprint.color }} />
                      <p className="text-sm text-white/70 italic">"{story}"</p>
                    </div>
                  ))}
                </div>

                {/* Tasks */}
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-wider text-white/40">Tareas Técnicas</p>
                  <ul className="space-y-1">
                    {sprint.tasks.map((task, i) => (
                      <li key={i} className="text-xs text-white/50 flex items-start gap-2">
                        <span style={{ color: sprint.color }}>•</span>
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Deliverable */}
                <div 
                  className="mt-4 p-3 rounded-lg"
                  style={{ background: `${sprint.color}15` }}
                >
                  <p className="text-xs uppercase tracking-wider mb-1" style={{ color: sprint.color }}>
                    Entregable
                  </p>
                  <p className="text-sm text-white/80">{sprint.deliverable}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="reveal stagger-4 glass-card flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#00f0ff]/20 flex items-center justify-center flex-shrink-0">
            <Mail className="text-[#00f0ff]" size={24} />
          </div>
          <div>
            <p className="text-white font-semibold">Roles del Proyecto</p>
            <p className="text-sm text-white/60">
              <span className="text-[#00f0ff]">Product Owner:</span> Cliente (valida requerimientos) | 
              <span className="text-[#b829f7]"> Scrum Master/Dev:</span> Responsable de desarrollo y despliegue
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

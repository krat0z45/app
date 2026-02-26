import { useEffect, useRef } from 'react';
import { Calendar, Clock, Flag } from 'lucide-react';

interface SlideProps {
  isActive: boolean;
}

const activities = [
  { id: '1.0', name: 'INICIO Y PLANIFICACIÓN (PM.1)', type: 'phase', weeks: [1, 1, 0, 0, 0, 0] },
  { id: '1.1', name: 'Definición de Requerimientos y Alcance', type: 'task', weeks: [1, 0, 0, 0, 0, 0] },
  { id: '1.2', name: 'Configuración de Repositorio y Entorno', type: 'task', weeks: [0, 1, 0, 0, 0, 0] },
  { id: '2.0', name: 'SPRINT 1: ARQUITECTURA E IDENTIDAD', type: 'phase', weeks: [0, 0, 1, 1, 0, 0] },
  { id: '2.1', name: 'Diseño UI/UX y Maquetación Base', type: 'task', weeks: [0, 0, 1, 0, 0, 0] },
  { id: '2.2', name: 'Desarrollo Frontend: Home y Currículum', type: 'task', weeks: [0, 0, 1, 1, 0, 0] },
  { id: '2.3', name: 'Review Sprint 1 (Despliegue Preview)', type: 'task', weeks: [0, 0, 0, 1, 0, 0] },
  { id: '3.0', name: 'SPRINT 2: FUNCIONALIDAD Y EMPLEO', type: 'phase', weeks: [0, 0, 0, 0, 1, 0] },
  { id: '3.1', name: 'Desarrollo Módulo Vacantes', type: 'task', weeks: [0, 0, 0, 0, 1, 0] },
  { id: '3.2', name: 'Lógica de Contacto y WhatsApp', type: 'task', weeks: [0, 0, 0, 0, 1, 0] },
  { id: '3.3', name: 'Review Sprint 2 (Pruebas Funcionales)', type: 'task', weeks: [0, 0, 0, 0, 1, 0] },
  { id: '4.0', name: 'SPRINT 3: PRODUCCIÓN Y CIERRE', type: 'phase', weeks: [0, 0, 0, 0, 0, 1] },
  { id: '4.1', name: 'Configuración Dominio/Correo (Namecheap)', type: 'task', weeks: [0, 0, 0, 0, 0, 1] },
  { id: '4.2', name: 'Pruebas Finales, SEO y Optimización', type: 'task', weeks: [0, 0, 0, 0, 0, 1] },
  { id: '4.3', name: 'Entrega Final y Acta de Cierre (PM.2)', type: 'task', weeks: [0, 0, 0, 0, 0, 1] },
];

const weekLabels = ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5', 'Sem 6'];

export default function SlideCronograma({ isActive }: SlideProps) {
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
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div className="space-y-3">
            <div className="reveal">
              <span className="badge badge-info">
                <Calendar size={14} />
                Cronograma
              </span>
            </div>
            <h2 className="reveal stagger-1 text-4xl lg:text-5xl font-bold">
              <span className="gradient-text">Plan de Actividades</span>
            </h2>
            <p className="reveal stagger-2 text-white/60">
              Duración Total: <span className="text-[#00f0ff] font-semibold">6 Semanas</span> | 
              Estructura: <span className="text-[#b829f7] font-semibold">3 Sprints de 2 semanas</span>
            </p>
          </div>

          {/* Legend */}
          <div className="reveal stagger-3 flex gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-[#00f0ff]/30 border border-[#00f0ff]" />
              <span className="text-white/60">Fase</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-[#00ff88]/30 border border-[#00ff88]" />
              <span className="text-white/60">Tarea</span>
            </div>
          </div>
        </div>

        {/* Gantt Chart Table */}
        <div className="reveal stagger-4 glass-card overflow-hidden animated-border p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#00f0ff]/20">
                  <th className="p-4 text-left text-xs uppercase tracking-wider text-white/60 w-16">ID</th>
                  <th className="p-4 text-left text-xs uppercase tracking-wider text-white/60">Actividad / Fase ISO 29110</th>
                  {weekLabels.map((week, i) => (
                    <th key={i} className="p-4 text-center text-xs uppercase tracking-wider text-white/60 w-16">
                      {week}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {activities.map((activity, index) => (
                  <tr 
                    key={index} 
                    className={`border-b border-white/5 transition-all duration-300 hover:bg-white/5 ${
                      activity.type === 'phase' ? 'bg-white/5' : ''
                    }`}
                  >
                    <td className="p-3">
                      <span className={`font-mono text-xs ${
                        activity.type === 'phase' ? 'text-[#00f0ff] font-bold' : 'text-white/40'
                      }`}>
                        {activity.id}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className={`text-sm ${
                        activity.type === 'phase' ? 'font-semibold text-white' : 'text-white/70'
                      }`}>
                        {activity.name}
                      </span>
                    </td>
                    {activity.weeks.map((active, i) => (
                      <td key={i} className="p-3 text-center">
                        {active === 1 && (
                          <div 
                            className={`w-full h-6 rounded mx-auto animate-pulse ${
                              activity.type === 'phase' 
                                ? 'bg-[#00f0ff]/40 border border-[#00f0ff]' 
                                : 'bg-[#00ff88]/40 border border-[#00ff88]'
                            }`}
                          />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="reveal stagger-5 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-card flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#00f0ff]/20 flex items-center justify-center">
              <Clock className="text-[#00f0ff]" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">42</p>
              <p className="text-xs text-white/60">Días totales</p>
            </div>
          </div>
          <div className="glass-card flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#b829f7]/20 flex items-center justify-center">
              <Flag className="text-[#b829f7]" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">3</p>
              <p className="text-xs text-white/60">Sprints</p>
            </div>
          </div>
          <div className="glass-card flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#00ff88]/20 flex items-center justify-center">
              <Calendar className="text-[#00ff88]" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">14</p>
              <p className="text-xs text-white/60">Días/Sprint</p>
            </div>
          </div>
          <div className="glass-card flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#ff6600]/20 flex items-center justify-center">
              <Clock className="text-[#ff6600]" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">15</p>
              <p className="text-xs text-white/60">Actividades</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

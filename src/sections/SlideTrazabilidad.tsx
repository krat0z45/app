import { useEffect, useRef } from 'react';
import { Link2, CheckCircle2 } from 'lucide-react';

interface SlideProps {
  isActive: boolean;
}

const tableData = [
  {
    problema: 'H1: Evaluadores dudan de la experiencia técnica sin ver pruebas físicas',
    hmw: '¿Cómo podríamos centralizar la exhibición de proyectos pasados?',
    requisito: 'Módulo de Galería y Clientes',
    criterio: 'El usuario debe poder hacer scroll por al menos 6 fotografías de obras reales y ver logotipos de clientes',
  },
  {
    problema: 'H2: Desorden en recepción de solicitudes de empleo por chat',
    hmw: '¿Cómo podríamos optimizar la recepción de solicitudes laborales?',
    requisito: 'Módulo de Vacantes (/vacantes)',
    criterio: 'El sistema mostrará 2 ofertas activas. Al dar clic, redirigirá a un formulario o correo de RRHH',
  },
  {
    problema: 'H3: Clientes prefieren contacto inmediato móvil, pero sin saturar con CVs',
    hmw: '¿Cómo podríamos habilitar un canal de contacto inmediato?',
    requisito: 'Botón Flotante de WhatsApp',
    criterio: 'Botón verde persistente en todas las vistas que abre la API de WhatsApp con mensaje predefinido',
  },
  {
    problema: 'H4: Falta de formalidad para licitaciones',
    hmw: '¿Cómo podríamos dotar a la empresa de infraestructura digital oficial?',
    requisito: 'Dominio y Correo Corporativo',
    criterio: 'El sitio debe cargar bajo https://swexcellence.com y los formularios enviar a contacto@swexcellence.com',
  },
  {
    problema: 'H5: Necesidad de transmitir valores corporativos rápidamente',
    hmw: '¿Cómo podríamos proyectar los valores de la empresa?',
    requisito: 'Sección de Currículum Empresarial',
    criterio: 'Renderizado rápido de la identidad visual de "SW Safety Excellence" (colores rojo oscuro/gris)',
  },
];

export default function SlideTrazabilidad({ isActive }: SlideProps) {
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
            <span className="badge badge-info">
              <Link2 size={14} />
              Trazabilidad
            </span>
          </div>
          <h2 className="reveal stagger-1 text-4xl lg:text-5xl font-bold">
            <span className="gradient-text">Del Descubrimiento a la Solución</span>
          </h2>
          <p className="reveal stagger-2 text-white/60 max-w-3xl mx-auto">
            Matriz que demuestra cómo la información de Design Thinking guía directamente 
            las decisiones de arquitectura y requisitos del producto
          </p>
        </div>

        {/* Dynamic Table */}
        <div className="reveal stagger-3 glass-card overflow-hidden animated-border p-0">
          <div className="overflow-x-auto">
            <table className="dynamic-table">
              <thead>
                <tr>
                  <th className="w-1/4">Problema (Design Thinking)</th>
                  <th className="w-1/4">Pregunta HMW</th>
                  <th className="w-1/4">Requisito / Sprint Backlog</th>
                  <th className="w-1/4">Criterio de Aceptación (Scrum)</th>
                </tr>
              </thead>
              <tbody>
                {tableData.map((row, index) => (
                  <tr key={index} className="group">
                    <td>
                      <div className="flex items-start gap-2">
                        <span className="text-[#ff00aa] font-mono text-xs mt-1">{row.problema.split(':')[0]}</span>
                        <span className="text-white/80 text-sm">{row.problema.split(':')[1]}</span>
                      </div>
                    </td>
                    <td>
                      <span className="text-white/60 text-sm italic">{row.hmw}</span>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-[#00ff88] flex-shrink-0" />
                        <span className="text-white text-sm font-medium">{row.requisito}</span>
                      </div>
                    </td>
                    <td>
                      <span className="text-white/70 text-sm">{row.criterio}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Legend */}
        <div className="reveal stagger-4 flex flex-wrap justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff00aa]" />
            <span className="text-white/60">Hallazgo de Empatía</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#00f0ff]" />
            <span className="text-white/60">Pregunta HMW</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#00ff88]" />
            <span className="text-white/60">Requisito Implementado</span>
          </div>
        </div>
      </div>
    </div>
  );
}

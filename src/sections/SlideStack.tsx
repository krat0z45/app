import { useEffect, useRef } from 'react';
import { Layers, Server, Globe, GitBranch, Zap } from 'lucide-react';

interface SlideProps {
  isActive: boolean;
}

const techStack = [
  {
    category: 'Frontend',
    icon: Layers,
    color: '#00f0ff',
    items: [
      { name: 'Next.js', desc: 'React Framework', level: 95 },
      { name: 'React', desc: 'UI Library', level: 90 },
      { name: 'Tailwind CSS', desc: 'Styling', level: 85 },
      { name: 'TypeScript', desc: 'Type Safety', level: 80 },
    ],
  },
  {
    category: 'Backend & APIs',
    icon: Server,
    color: '#b829f7',
    items: [
      { name: 'Next.js API Routes', desc: 'Serverless Functions', level: 85 },
      { name: 'React Hook Form', desc: 'Form Management', level: 90 },
      { name: 'WhatsApp API', desc: 'Messaging Integration', level: 75 },
    ],
  },
  {
    category: 'Infraestructura',
    icon: Globe,
    color: '#00ff88',
    items: [
      { name: 'Vercel', desc: 'Deployment & CI/CD', level: 95 },
      { name: 'Namecheap', desc: 'Domain & DNS', level: 90 },
      { name: 'Private Email', desc: 'Corporate Mail', level: 85 },
    ],
  },
  {
    category: 'DevOps',
    icon: GitBranch,
    color: '#ff6600',
    items: [
      { name: 'Git', desc: 'Version Control', level: 90 },
      { name: 'GitHub', desc: 'Repository Hosting', level: 95 },
      { name: 'Vercel CI', desc: 'Auto Deployment', level: 90 },
    ],
  },
];

export default function SlideStack({ isActive }: SlideProps) {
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
              <span className="badge badge-info">
                <Zap size={14} />
                Tecnología
              </span>
            </div>
            <h2 className="reveal stagger-1 text-4xl lg:text-5xl font-bold">
              <span className="gradient-text">Stack Tecnológico</span>
            </h2>
            <p className="reveal stagger-2 text-white/70">
              Tecnologías modernas seleccionadas para garantizar rendimiento, 
              escalabilidad y experiencia de usuario óptima.
            </p>
          </div>

          {/* Tech Cards */}
          <div className="reveal stagger-3 space-y-4">
            {techStack.map((stack, index) => (
              <div 
                key={index}
                className="glass-card group"
                style={{ borderColor: `${stack.color}30` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: `${stack.color}20` }}
                  >
                    <stack.icon size={20} style={{ color: stack.color }} />
                  </div>
                  <h3 className="font-bold text-white">{stack.category}</h3>
                </div>

                <div className="space-y-3">
                  {stack.items.map((item, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-white">{item.name}</span>
                        <span className="text-xs text-white/50">{item.desc}</span>
                      </div>
                      <div className="progress-bar">
                        <div 
                          className="progress-bar-fill"
                          style={{ 
                            width: `${item.level}%`,
                            background: `linear-gradient(90deg, ${stack.color}, ${stack.color}80)`
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="reveal stagger-2 lg:sticky lg:top-8">
          <div className="relative rounded-2xl overflow-hidden animated-border">
            <img
              src="/slide-tech.jpg"
              alt="Technology Stack"
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />
          </div>

          {/* Stats */}
          <div className="reveal stagger-4 mt-6 grid grid-cols-3 gap-4">
            <div className="glass-card text-center p-4">
              <p className="text-3xl font-bold text-[#00f0ff]">99.9%</p>
              <p className="text-xs text-white/60 mt-1">Uptime</p>
            </div>
            <div className="glass-card text-center p-4">
              <p className="text-3xl font-bold text-[#b829f7]">&lt;1s</p>
              <p className="text-xs text-white/60 mt-1">Load Time</p>
            </div>
            <div className="glass-card text-center p-4">
              <p className="text-3xl font-bold text-[#00ff88]">100</p>
              <p className="text-xs text-white/60 mt-1">Lighthouse</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

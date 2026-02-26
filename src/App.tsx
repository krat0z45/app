import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import SlideIntro from './sections/SlideIntro';
import SlideContexto from './sections/SlideContexto';
import SlideDesignThinking from './sections/SlideDesignThinking';
import SlideTrazabilidad from './sections/SlideTrazabilidad';
import SlideStack from './sections/SlideStack';
import SlideCronograma from './sections/SlideCronograma';
import SlideSprints from './sections/SlideSprints';
import SlideRiesgos from './sections/SlideRiesgos';
import SlideDeploy from './sections/SlideDeploy';

const slides = [
  SlideIntro,
  SlideContexto,
  SlideDesignThinking,
  SlideTrazabilidad,
  SlideStack,
  SlideCronograma,
  SlideSprints,
  SlideRiesgos,
  SlideDeploy,
];

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');

  const nextSlide = useCallback(() => {
    setDirection('next');
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection('prev');
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  const goToSlide = useCallback((index: number) => {
    setDirection(index > currentSlide ? 'next' : 'prev');
    setCurrentSlide(index);
  }, [currentSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(slides.length - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide, goToSlide]);

  // Auto-play
  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(nextSlide, 8000);
    return () => clearInterval(interval);
  }, [isAutoPlay, nextSlide]);

  // Generate floating particles
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 15}s`,
    duration: `${10 + Math.random() * 10}s`,
  }));

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#0a0a0f]">
      {/* Animated Background Grid */}
      <div className="bg-grid" />
      
      {/* Floating Particles */}
      <div className="particles">
        {particles.map((p) => (
          <div
            key={p.id}
            className="particle"
            style={{
              left: p.left,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      {/* Slide Container */}
      <div className="slide-container">
        {slides.map((SlideComponent, index) => {
          let slideClass = 'slide';
          if (index === currentSlide) slideClass += ' active';
          else if (direction === 'next' && index < currentSlide) slideClass += ' prev';
          else if (direction === 'prev' && index > currentSlide) slideClass += ' prev';

          return (
            <div key={index} className={slideClass}>
              <SlideComponent isActive={index === currentSlide} />
            </div>
          );
        })}
      </div>

      {/* Navigation Controls */}
      <div className="nav-controls">
        <button
          className="nav-btn"
          onClick={prevSlide}
          disabled={currentSlide === 0}
          aria-label="Slide anterior"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="slide-counter">
          <span>{currentSlide + 1}</span> / {slides.length}
        </div>

        {/* Slide Indicators */}
        <div className="flex gap-1.5">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'w-6 bg-[#00f0ff] shadow-[0_0_10px_#00f0ff]'
                  : 'bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Ir a slide ${index + 1}`}
            />
          ))}
        </div>

        <button
          className="nav-btn"
          onClick={() => setIsAutoPlay(!isAutoPlay)}
          aria-label={isAutoPlay ? 'Pausar' : 'Reproducir'}
        >
          {isAutoPlay ? <Pause size={18} /> : <Play size={18} />}
        </button>

        <button
          className="nav-btn"
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          aria-label="Siguiente slide"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Keyboard Hint */}
      <div className="fixed bottom-2 right-4 text-xs text-white/30 z-50">
        Usa ← → para navegar
      </div>
    </div>
  );
}

export default App;

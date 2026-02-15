'use client';

import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Phase 1: Envelope moves down and grows (scroll 0-500) — flap stays CLOSED
  const moveProgress = Math.min(scrollY / 500, 1);
  // Phase 2: Flap opens ONLY after envelope is in final position (scroll 500-900)
  const flapProgress = Math.min(Math.max((scrollY - 500) / 400, 0), 1);

  return (
    <div className="min-h-[600vh] bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100 overflow-x-hidden">
      
      {/* LAYER 0: Envelope base background — always behind everything */}
      <div 
        className="fixed inset-0 flex items-center justify-center pointer-events-none"
        style={{ zIndex: 1 }}
      >
        <div
          className="w-[90vw]"
          style={{
            maxWidth: `${28 + moveProgress * 16}rem`,
            transform: `translateY(${moveProgress * 55}vh) scale(${1 + moveProgress * 0.15})`,
            transition: 'transform 0.1s ease-out, max-width 0.1s ease-out',
          }}
        >
          <div className="relative w-full" style={{ aspectRatio: '16/10' }}>
            <div className="absolute inset-0 rounded-lg shadow-2xl overflow-hidden" style={{ background: 'linear-gradient(180deg, #fce7f3 0%, #fbcfe8 100%)' }} />
          </div>
        </div>
      </div>

      {/* LAYER A: Flap/Lengua — on top until flap fully opens, then behind content */}
      <div 
        className="fixed inset-0 flex items-center justify-center pointer-events-none"
        style={{ zIndex: flapProgress < 1 ? 30 : 5 }}
      >
        <div
          className="w-[90vw]"
          style={{
            maxWidth: `${28 + moveProgress * 16}rem`,
            transform: `translateY(${moveProgress * 55}vh) scale(${1 + moveProgress * 0.15})`,
            transition: 'transform 0.1s ease-out, max-width 0.1s ease-out',
          }}
        >
          <div className="relative w-full" style={{ aspectRatio: '16/10' }}>
            {/* Fill to bridge gap with rectangle layer below */}
            <div className="absolute inset-0 rounded-lg overflow-hidden" style={{ background: 'linear-gradient(180deg, #f9a8d4 0%, #f472b6 60%, #ec4899 100%)' }} />

            {/* Top Flap (Lengua) */}
            <div
              className="absolute inset-x-0 top-0 origin-top"
              style={{
                height: '62%', 
                transform: `rotateX(${flapProgress * -180}deg)`,
                transformStyle: 'preserve-3d',
                transition: 'transform 0.1s ease-out',
              }}
            >
              <div 
                className="absolute inset-0" 
                style={{
                  background: 'linear-gradient(180deg, #ec4899 0%, #f472b6 50%, #f9a8d4 100%)',
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.12))',
                }}
              >
                <div className="absolute inset-0" style={{ 
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.2) 0%, transparent 40%)',
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                }} />
              </div>
              
              {/* Wax Seal Heart */}
              <div 
                className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center"
                style={{ 
                  bottom: '0%', 
                  transform: `translateY(50%) scale(${1 - flapProgress * 0.3})`,
                  opacity: 1 - flapProgress,
                }}
              >
                <div className="relative">
                  <div className="absolute -inset-2 rounded-full opacity-40" style={{ background: 'radial-gradient(circle, rgba(225,29,72,0.4) 0%, transparent 70%)' }} />
                  <div className="w-12 h-12 rounded-full flex items-center justify-center border-2 border-rose-400/30" 
                       style={{ 
                         boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.3), 0 3px 8px rgba(0,0,0,0.3), 0 1px 2px rgba(0,0,0,0.2)',
                         background: 'radial-gradient(circle at 30% 30%, #e11d48, #9f1239)'
                       }}
                  >
                    <Heart className="w-6 h-6 text-rose-100 fill-rose-100/20 drop-shadow-sm" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll hint */}
          <div className="text-center mt-6 text-rose-400 text-sm transition-opacity duration-300" 
               style={{ opacity: scrollY < 50 ? 1 : 0 }}>
            <p className="animate-bounce">↓ Desliza para abrir ↓</p>
          </div>
        </div>
      </div>

      {/* LAYER B: Pink rectangle — IN FRONT of content (z:25) */}
      <div 
        className="fixed inset-0 flex items-center justify-center pointer-events-none"
        style={{ zIndex: 25 }}
      >
        <div
          className="w-[90vw]"
          style={{
            maxWidth: `${28 + moveProgress * 16}rem`,
            transform: `translateY(${moveProgress * 55}vh) scale(${1 + moveProgress * 0.15})`,
            transition: 'transform 0.1s ease-out, max-width 0.1s ease-out',
          }}
        >
          <div className="relative w-full" style={{ aspectRatio: '16/10' }}>
            <div className="absolute inset-x-0 bottom-0 rounded-b-lg overflow-hidden" style={{ height: '105%', top: '-5%' }}>
              <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #f9a8d4 0%, #f472b6 60%, #ec4899 100%)' }} />
              <div className="absolute inset-0 opacity-15" style={{ background: 'linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.15) 100%)' }} />
            </div>
          </div>
        </div>
      </div>

      {/* CONTENT CARD - scrolls naturally, BEHIND the envelope (z-index 10 < envelope z-index 20) */}
      {/* The envelope covers the content below its top edge, creating the "comes out" effect */}
      <div 
        className="relative flex justify-center"
        style={{ 
          paddingTop: '220vh',
          zIndex: 10,
        }}
      >
        <div className="w-[90vw] max-w-2xl">
          <div className="bg-white rounded-t-lg shadow-2xl p-8 md:p-12">
            <div className="text-center mb-12 pt-8">
              <h1 className="text-5xl font-serif text-rose-600 mb-4">Para ti</h1>
              <p className="text-rose-400 text-sm tracking-widest">CON TODO MI CORAZÓN</p>
            </div>

            <div className="space-y-32 mt-16">
              <Section delay={200} scrollY={scrollY}>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="aspect-square rounded-2xl shadow-lg overflow-hidden">
                    <img src="/f1.png" alt="Momentos" className="w-full h-full object-cover" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-3xl font-serif text-rose-700">Momentos</h2>
                    <p className="text-gray-700 leading-relaxed">
                      Gracias por aceptar ser mi Valentine aunque estemos lejos, mi amor. Es increíble cómo el tiempo avanza, no sabes la falta que me haces. Aún mantengo en mi memoria esta imagen porque es la última vez que te vi antes de irte a Bolivia. Es increíble cómo vuela el tiempo. He sentido que han sido meses y apenas son 3 semanas. Y aunque nosotros pasemos lejos este día especial, no es el único que vamos a tener. Van a haber muchas más ocasiones para celebrar esta hermosa fecha.
                    </p>
                  </div>
                </div>
              </Section>

              <Section delay={200} scrollY={scrollY}>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="space-y-4 order-2 md:order-1">
                    <h2 className="text-3xl font-serif text-rose-700">Apoyarte</h2>
                    <p className="text-gray-700 leading-relaxed">
                      Me siento feliz de ser el hombre que te ha visto crecer, cómo siempre te has terminado superando. Una persona que nunca se rinde. Que siempre es la mejor versión de sí misma. Es increíble cómo el tiempo contigo pasa volando y apenas se siente. Quisiera detener el tiempo atrapando los recuerdos donde estamos juntos siendo felices. Qué bonito es revivir todo lo que hemos pasado juntos.
                    </p>
                  </div>
                  <div className="aspect-square rounded-2xl shadow-lg overflow-hidden order-1 md:order-2">
                    <img src="/f2.png" alt="Apoyarte" className="w-full h-full object-cover" />
                  </div>
                </div>
              </Section>

              <Section delay={200} scrollY={scrollY}>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="aspect-square rounded-2xl shadow-lg overflow-hidden">
                    <img src="/f3.png" alt="Gracias por apoyarme" className="w-full h-full object-cover" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-3xl font-serif text-rose-700">Gracias por apoyarme</h2>
                    <p className="text-gray-700 leading-relaxed">
                      Gracias por darme un calor muy especial. Es increíble, desde el día uno el valor que me diste aunque yo no me lo daba. Gracias por tenerme paciencia y estar conmigo en las buenas y en las malas. Tú me haces sentir amado, bendecido y escuchado. Es increíble cómo alguien puede apoyarte tanto, y me alegra que esa persona hayas sido tú.
                    </p>
                  </div>
                </div>
              </Section>

              <Section delay={200} scrollY={scrollY}>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="space-y-4 order-2 md:order-1">
                    <h2 className="text-3xl font-serif text-rose-700">Sueños</h2>
                    <p className="text-gray-700 leading-relaxed">
                      Sé que el apoyo y la confianza mutua en todas las decisiones que hemos tomado es lo que nos ha llevado hasta aquí. Sé que van a venir muchos Valentines más juntos. Quiero estar junto a ti todos los días, celebrarlo y pasarlo bien todos los días. No solo en fechas especiales. Gracias por demostrarme que eso existe y que para ser feliz no se necesita mucho, solo te necesitaba a ti. Te amo.
                    </p>
                  </div>
                  <div className="aspect-square rounded-2xl shadow-lg overflow-hidden order-1 md:order-2">
                    <img src="/f4.png" alt="Sueños" className="w-full h-full object-cover" />
                  </div>
                </div>
              </Section>

              <Section delay={200} scrollY={scrollY}>
                <div className="text-center py-16">
                  <Heart className="w-20 h-20 mx-auto mb-6 text-rose-500 animate-pulse" fill="currentColor" />
                  <h2 className="text-4xl font-serif text-rose-700 mb-6">Te amo</h2>
                  <p className="text-gray-600 text-lg max-w-md mx-auto leading-relaxed">
                    Por siempre y para siempre, mi corazón es tuyo.
                    Gracias por existir y por hacerme el ser más afortunado del mundo.
                  </p>
                  <div className="mt-8 text-rose-400 text-sm tracking-widest">
                    FELIZ SAN VALENTÍN
                  </div>
                </div>
              </Section>
            </div>

            <div className="h-48" />
          </div>
        </div>
      </div>

    </div>
  );
}

interface SectionProps {
  children: React.ReactNode;
  delay: number;
  scrollY: number;
}

function Section({ children, delay, scrollY }: SectionProps) {
  const [ref, setRef] = useState<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!ref) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(ref);
    return () => observer.disconnect();
  }, [ref]);

  return (
    <div
      ref={setRef}
      className="transition-all duration-1000 ease-out"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
        transitionDelay: isVisible ? `${delay}ms` : '0ms',
      }}
    >
      {children}
    </div>
  );
}

export default App;

import { useState } from 'react';
import { Database, Layers, Code2, Shield, ArrowRight } from 'lucide-react';
import { CAPABILITIES } from '../data/siteData';

const ICONS = {
  database: Database,
  layers: Layers,
  code: Code2,
  shield: Shield,
};

export function CapabilitiesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="capabilities"
      className="py-24 sm:py-32 bg-zinc-950 text-white relative overflow-hidden"
    >
      {/* Subtle geometric line pattern */}
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-50" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 sm:mb-20">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Our Capabilities
          </h2>
          <div className="w-12 h-1 bg-red-600 mx-auto mt-4 rounded-full" />
        </div>

        <div className="space-y-12 sm:space-y-16 max-w-4xl mx-auto">
          {CAPABILITIES.map((cap, index) => {
            const Icon = ICONS[cap.iconName];
            const isActive = activeIndex === index;

            return (
              <div
                key={cap.number}
                onClick={() => setActiveIndex(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(index);
                  }
                }}
                className={`group grid md:grid-cols-12 gap-6 md:gap-10 items-start pb-12 border-b border-zinc-800/80 last:border-b-0 last:pb-0 cursor-pointer transition-opacity duration-300 ${
                  isActive ? 'opacity-100' : 'opacity-65 hover:opacity-95'
                }`}
              >
                {/* Big Number */}
                <div className="md:col-span-3 flex items-center gap-4">
                  <span
                    className={`font-display text-5xl sm:text-6xl font-bold tracking-tight transition-colors ${
                      isActive ? 'text-white' : 'text-zinc-700 group-hover:text-zinc-500'
                    }`}
                  >
                    {cap.number}
                  </span>
                  {isActive && (
                    <span className="hidden sm:inline-block w-8 h-0.5 bg-red-600" />
                  )}
                </div>

                {/* Details */}
                <div className="md:col-span-9">
                  <div className="flex items-center gap-3.5 mb-3">
                    <div
                      className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors ${
                        isActive
                          ? 'bg-red-600/15 border-red-500 text-red-500'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {cap.title}
                    </h3>
                  </div>

                  <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                    {cap.description}
                  </p>

                  {/* 2-Column Sub-Capabilities */}
                  <div className="grid grid-cols-2 gap-x-8 gap-y-2.5 mt-6">
                    {cap.subItems.map((sub) => (
                      <div
                        key={sub}
                        className="text-sm font-medium text-zinc-200 flex items-center gap-2"
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isActive ? 'bg-red-500' : 'bg-zinc-600'
                          }`}
                        />
                        {sub}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg border border-zinc-700 hover:border-red-600 hover:bg-red-600 text-white text-sm font-semibold transition-all"
          >
            <span>Discuss Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

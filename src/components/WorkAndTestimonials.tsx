import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  X,
  BarChart3,
  ShieldCheck,
} from 'lucide-react';
import {
  WORK_ITEMS,
  TESTIMONIALS,
  PARTNERS,
  type WorkItem,
} from '../data/siteData';

export function WorkAndTestimonials() {
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const currentTestimonial = TESTIMONIALS[testimonialIdx];

  const prevTestimonial = () =>
    setTestimonialIdx((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  const nextTestimonial = () =>
    setTestimonialIdx((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));

  return (
    <>
      {/* Explore our Work (Pure White Alternating Layout) */}
      <section id="work" className="py-24 sm:py-32 bg-white text-zinc-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 sm:mb-24">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-950">
              Explore our Work
            </h2>
            <p className="mt-3 text-zinc-500 max-w-xl mx-auto text-sm sm:text-base">
              Enterprise platforms, cloud migrations, and high-security systems built by
              SmartWhizz Solutions.
            </p>
          </div>

          <div className="space-y-20 sm:space-y-28">
            {WORK_ITEMS.map((item, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <div
                  key={item.id}
                  className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center"
                >
                  {/* Text Column */}
                  <div
                    className={`lg:col-span-5 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <span className="font-mono text-xs font-semibold uppercase tracking-widest text-red-600">
                      {item.tag}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-zinc-950 mt-3 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-zinc-600 text-sm sm:text-base leading-relaxed mt-4">
                      {item.description}
                    </p>

                    <button
                      type="button"
                      onClick={() => setSelectedWork(item)}
                      className="group mt-7 inline-flex items-center gap-2.5 text-sm font-semibold text-zinc-950 hover:text-red-600 transition-colors cursor-pointer"
                    >
                      <span>Read Case Study</span>
                      <span className="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  </div>

                  {/* Clean Product UI Mockup Card */}
                  <div
                    className={`lg:col-span-7 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div
                      onClick={() => setSelectedWork(item)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedWork(item);
                        }
                      }}
                      className={`rounded-2xl p-6 sm:p-10 ${item.accentBg} shadow-lg hover:shadow-xl transition-all cursor-pointer group`}
                    >
                      <div className="rounded-xl bg-white text-zinc-950 p-5 sm:p-6 shadow-md border border-zinc-100 transition-transform duration-300 group-hover:-translate-y-1">
                        {/* Mockup Top Bar */}
                        <div className="flex items-center justify-between pb-4 border-b border-zinc-100">
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
                            <span className="w-2.5 h-2.5 rounded-full bg-zinc-300" />
                            <span className="w-2.5 h-2.5 rounded-full bg-zinc-300" />
                            <span className="ml-2 font-mono text-xs font-semibold text-zinc-700">
                              {item.client}
                            </span>
                          </div>
                          <span className="inline-flex items-center gap-1 text-[11px] font-mono text-red-600 bg-red-50 px-2 py-0.5 rounded-md font-semibold">
                            {idx === 0 ? (
                              <BarChart3 className="w-3 h-3" />
                            ) : (
                              <ShieldCheck className="w-3 h-3" />
                            )}
                            PRODUCTION
                          </span>
                        </div>

                        {/* Mockup Metrics Row */}
                        <div className="grid grid-cols-3 gap-3 mt-5">
                          {item.metrics.map((m) => (
                            <div
                              key={m.label}
                              className="p-3 rounded-lg bg-zinc-50 border border-zinc-100"
                            >
                              <div className="font-display text-lg sm:text-xl font-bold text-zinc-950">
                                {m.value}
                              </div>
                              <div className="text-[11px] text-zinc-500 mt-0.5">
                                {m.label}
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Mockup Tech Pills */}
                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {item.stack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded bg-zinc-100 text-zinc-700 font-mono text-[11px]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-16 text-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-colors shadow-sm"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Testimonial Carousel (Pure White) */}
      <section
        id="testimonials"
        className="py-20 sm:py-28 bg-white text-zinc-950 border-t border-zinc-100"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start gap-8 md:gap-12">
            {/* Large Red Quote Mark */}
            <div
              className="font-display text-8xl leading-none font-bold text-red-600 select-none shrink-0"
              aria-hidden="true"
            >
              &ldquo;
            </div>

            <div className="flex-1">
              <p className="text-lg sm:text-xl text-zinc-800 leading-relaxed font-medium">
                {currentTestimonial.quote}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-zinc-950 text-white font-display font-bold text-sm flex items-center justify-center">
                    {currentTestimonial.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-zinc-950">
                      {currentTestimonial.author}
                    </div>
                    <div className="text-xs text-zinc-500">
                      {currentTestimonial.role}
                    </div>
                  </div>
                </div>

                {/* Carousel Controls */}
                <div className="flex items-center gap-3 text-sm font-mono text-zinc-500">
                  <button
                    type="button"
                    onClick={prevTestimonial}
                    aria-label="Previous testimonial"
                    className="p-2 rounded-full border border-zinc-200 hover:border-red-600 hover:text-red-600 transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <span className="text-zinc-950 font-semibold">
                    {testimonialIdx + 1} / {TESTIMONIALS.length}
                  </span>
                  <button
                    type="button"
                    onClick={nextTestimonial}
                    aria-label="Next testimonial"
                    className="p-2 rounded-full border border-zinc-200 hover:border-red-600 hover:text-red-600 transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Strip (Clean Light Gray) */}
      <section className="py-14 bg-zinc-50 border-t border-zinc-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold text-zinc-700 mb-8">
            Trusted by forward-thinking teams
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
            {PARTNERS.map((partner) => (
              <div
                key={partner}
                className="font-display font-bold text-xs sm:text-sm tracking-widest text-zinc-400 hover:text-zinc-950 transition-colors"
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Detail Modal */}
      {selectedWork && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-sm"
          onClick={() => setSelectedWork(null)}
        >
          <div
            className="relative w-full max-w-xl rounded-2xl bg-white text-zinc-950 border border-zinc-200 p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedWork(null)}
              className="absolute top-5 right-5 p-2 rounded-lg text-zinc-500 hover:text-zinc-950 hover:bg-zinc-100 cursor-pointer"
              aria-label="Close case study"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-red-600">
              {selectedWork.tag} · {selectedWork.client}
            </span>
            <h3 className="font-display text-2xl font-bold text-zinc-950 mt-2">
              {selectedWork.title}
            </h3>
            <p className="text-zinc-600 text-sm mt-3 leading-relaxed">
              {selectedWork.description}
            </p>

            <div className="mt-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
                Key Outcomes
              </h4>
              <ul className="space-y-2.5">
                {selectedWork.highlights.map((res) => (
                  <li key={res} className="flex items-start gap-2.5 text-sm text-zinc-800">
                    <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span>{res}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedWork(null)}
                className="px-4 py-2.5 rounded-lg text-sm font-medium text-zinc-600 hover:bg-zinc-100 cursor-pointer"
              >
                Close
              </button>
              <a
                href="#contact"
                onClick={() => setSelectedWork(null)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-colors"
              >
                Start Similar Project
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

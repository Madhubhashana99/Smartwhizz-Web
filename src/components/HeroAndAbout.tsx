import { ArrowRight, Lightbulb, Target } from 'lucide-react';
import { RobotAnimation } from './RobotAnimation';

export function HeroAndAbout() {
  return (
    <>
      {/* Hero Section (Pure White, Clean Editorial Layout) */}
      <section id="top" className="pt-32 pb-16 sm:pt-40 sm:pb-24 bg-white text-zinc-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Left Headline & CTA */}
            <div className="lg:col-span-7">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-zinc-950 leading-[1.1]">
                We build &amp; deliver{' '}
                <span className="text-red-600">impactful IT</span> products
              </h1>
              <p className="mt-5 text-base sm:text-lg text-zinc-500 max-w-xl leading-relaxed">
                SmartWhizz Solutions partners with ambitious organizations to deliver
                cutting-edge software, cloud infrastructure, and Zero-Trust security.
              </p>

              <div className="mt-8">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-all shadow-sm shadow-red-600/20"
                >
                  <span>View our Work</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Animated Robot */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <RobotAnimation />
            </div>
          </div>

          {/* Clean Full-Width Team Image */}
          <div className="mt-14 sm:mt-16">
            <div className="rounded-2xl overflow-hidden border border-zinc-200 shadow-lg shadow-zinc-200/50 bg-zinc-100">
              <img
                src="/hero-team.jpg"
                alt="SmartWhizz Solutions engineering team collaborating in a modern office"
                className="w-full h-[260px] sm:h-[380px] lg:h-[460px] object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About / Team Value Proposition (Pure White) */}
      <section id="about" className="py-16 sm:py-24 bg-white text-zinc-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 leading-tight">
                We are a team of creative, innovative and hardworking engineers
              </h2>
              <p className="mt-5 text-zinc-600 text-sm sm:text-base leading-relaxed">
                When deep technical expertise, clean design, and disciplined execution come
                together, complex business challenges turn into reliable digital products
                that scale effortlessly.
              </p>

              <a
                href="#capabilities"
                className="group mt-7 inline-flex items-center gap-2.5 text-sm font-semibold text-zinc-950 hover:text-red-600 transition-colors"
              >
                <span>Know more about us</span>
                <span className="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            </div>

            {/* Right Two Clean Feature Blocks */}
            <div className="lg:col-span-6 space-y-10">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-red-50 border border-red-100 text-red-600 flex items-center justify-center shrink-0">
                  <Lightbulb className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-zinc-950">
                    Innovation within an institution
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed mt-2">
                    We re-architect legacy workflows to produce faster operations, modern
                    cloud systems, and resilient digital products tailored to your team.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-zinc-100 border border-zinc-200 text-zinc-950 flex items-center justify-center shrink-0">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-zinc-950">
                    Built for impact
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed mt-2">
                    We provide distinctive IT solutions to goal-driven organizations so they
                    stand out from competitors and achieve measurable growth.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

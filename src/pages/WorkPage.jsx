import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { caseStudies } from '../data/caseStudies'

const categories = ['All', 'Mobile', 'Web & SaaS', 'E-Commerce']

const WorkPage = () => {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered =
    activeCategory === 'All'
      ? caseStudies
      : caseStudies.filter((s) => s.filterCategory === activeCategory)

  return (
    <section className="pt-32 pb-24 md:pt-40 md:pb-32 bg-[#FAFAFA] min-h-screen">
      <div className="container-xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-neutral-500 hover:text-[#0A0A0A] transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          <span>Back to Home</span>
        </Link>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-10 border-b border-neutral-200">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold tracking-widest uppercase text-neutral-500 block mb-3">
              [ Portfolio · {caseStudies.length} Projects ]
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#0A0A0A] tracking-[-0.03em] leading-tight">
              Systems &amp; products shipped.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#525252] leading-relaxed">
              Mobile apps, web platforms, retail tools, and institutional software built for real-world operations.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-mono text-xs px-3.5 py-2 rounded-xl transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#0A0A0A] text-white font-semibold'
                    : 'bg-white text-neutral-600 border border-neutral-200 hover:border-neutral-400 hover:text-[#0A0A0A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((study) => (
            <article
              key={study.id}
              className="rounded-2xl bg-white border border-neutral-200 overflow-hidden flex flex-col justify-between transition-colors hover:border-neutral-400"
            >
              {/* Visual Header: Browser Frame, Phone Preview, or System Flow Preview */}
              {study.image ? (
                <div className={`${study.canvasBg} border-b border-neutral-200/80 p-6 sm:p-8 flex items-center justify-center relative min-h-[300px]`}>
                  <span className="absolute top-4 left-4 font-mono text-[11px] px-2.5 py-1 rounded-full bg-white/95 text-neutral-800 border border-neutral-200 font-semibold z-10">
                    {study.badge}
                  </span>
                  {study.frameType === 'desktop' ? (
                    <div className="w-full max-w-[440px] mt-6 rounded-xl bg-white border border-neutral-200 shadow-lg overflow-hidden">
                      <div className="h-6 bg-neutral-100 border-b border-neutral-200 px-3 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-neutral-300" />
                        <span className="w-2 h-2 rounded-full bg-neutral-300" />
                        <span className="w-2 h-2 rounded-full bg-neutral-300" />
                      </div>
                      <img
                        src={study.image}
                        alt={study.title}
                        className="w-full h-auto block"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="w-[160px] rounded-[26px] p-1.5 bg-neutral-900 border border-neutral-800 shadow-lg">
                      <div className={`rounded-[20px] overflow-hidden bg-neutral-950 ${study.screenAspect} w-full`}>
                        <img
                          src={study.image}
                          alt={study.title}
                          className="w-full h-full object-cover object-top"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className={`${study.canvasBg || 'bg-[#F4F4F5]'} border-b border-neutral-200/80 p-6 sm:p-8 flex items-center justify-center relative min-h-[300px]`}>
                  <span className="absolute top-4 left-4 font-mono text-[11px] px-2.5 py-1 rounded-full bg-white/95 text-neutral-800 border border-neutral-200 font-semibold">
                    {study.badge}
                  </span>
                  <div className="w-full max-w-[440px] mt-6 rounded-xl bg-white border border-neutral-200 shadow-lg overflow-hidden">
                    <div className="h-6 bg-neutral-100 border-b border-neutral-200 px-3 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-neutral-300" />
                        <span className="w-2 h-2 rounded-full bg-neutral-300" />
                        <span className="w-2 h-2 rounded-full bg-neutral-300" />
                      </div>
                      <span className="font-mono text-[10px] text-emerald-700 font-medium">
                        {study.liveStatus}
                      </span>
                    </div>
                    <div className="p-4 space-y-2">
                      {study.diagramSteps.map((step) => (
                        <div
                          key={step.step}
                          className="px-3 py-2 rounded-lg bg-[#FAFAFA] border border-neutral-200/80 flex items-center gap-3"
                        >
                          <span className="font-mono text-[11px] font-bold text-[#0052FF] shrink-0">
                            {step.step}
                          </span>
                          <div className="min-w-0">
                            <span className="text-xs font-semibold text-[#0A0A0A] block truncate">
                              {step.node}
                            </span>
                            <span className="text-[11px] text-[#525252] block truncate">
                              {step.role}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Content */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#0052FF] block mb-2">
                    {study.eyebrow}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#0A0A0A] tracking-tight">
                    {study.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-[#525252] leading-relaxed">
                    {study.hook}
                  </p>

                  <ul className="space-y-2 my-5 py-4 border-y border-neutral-200/80">
                    {study.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-700">
                        <Check size={14} className="text-[#059669] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {study.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-neutral-100 text-neutral-700 border border-neutral-200/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <Link
                      to={`/work/${study.id}`}
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0A0A0A] hover:text-[#0052FF] transition-colors"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                    </Link>

                    {study.links?.map((item) => (
                      <a
                        key={item.url}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono text-neutral-500 hover:text-[#0A0A0A] transition-colors"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight size={13} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 p-7 sm:p-10 rounded-2xl bg-[#09090B] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              Need something similar built?
            </h2>
            <p className="text-sm text-zinc-400 mt-1">
              Tell us what you are building and get direct feedback from a senior engineer.
            </p>
          </div>
          <Link
            to="/#contact"
            className="px-5 py-3 rounded-xl bg-white text-[#09090B] font-semibold text-sm hover:bg-neutral-100 transition-colors inline-flex items-center justify-center gap-2 shrink-0"
          >
            <span>Start a Project</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default WorkPage

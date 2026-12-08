import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, FileText } from 'lucide-react'
import { caseStudies } from '../../data/caseStudies'
import ArchitecturePlaybookModal from '../ui/ArchitecturePlaybookModal'

const featuredStudies = caseStudies.filter((s) => s.featured)

export const CaseStudies = () => {
  const [showPlaybook, setShowPlaybook] = useState(false)

  const handleScroll = (href) => {
    const target = document.querySelector(href)
    if (target) {
      const offset = 76
      const top = target.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <section id="case-studies" className="py-20 md:py-28 bg-[#FAFAFA] border-t border-neutral-200">
      <div className="container-xl">

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14 sm:mb-20">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold tracking-widest uppercase text-neutral-500 block mb-4">
              [ 01 / Selected Work ]
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-[#0A0A0A] tracking-[-0.03em] leading-tight">
              Proof of execution. Real systems shipped.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#525252] leading-relaxed font-normal">
              Production mobile, web, and commerce systems we've designed and shipped.
            </p>
          </div>
          <Link
            to="/work"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0A0A0A] hover:text-[#0052FF] transition-colors shrink-0 pb-1"
          >
            <span>View all {caseStudies.length} projects</span>
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 2-Column Alternating Case Study Showcases */}
        <div className="space-y-20 sm:space-y-28">
          {featuredStudies.map((study, index) => {
            const isEven = index % 2 === 1
            return (
              <div
                key={study.id}
                id={`case-study-${study.id}`}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                {/* Visual Canvas */}
                <div className={`lg:col-span-7 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div
                    className={`relative rounded-3xl ${study.canvasBg} border ${study.borderColor} p-6 sm:p-10 lg:p-12 min-h-[420px] sm:min-h-[480px] flex items-center justify-center overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.03)] group transition-all duration-300 hover:shadow-lg`}
                  >
                    <div className="absolute top-5 left-5">
                      <span className="font-mono text-[11px] px-3 py-1 rounded-full bg-white/95 text-neutral-800 border border-neutral-200/90 shadow-2xs backdrop-blur-xs font-semibold">
                        {study.badge}
                      </span>
                    </div>

                    {/* Standardized Phone Canvas Frame */}
                    <div className="w-[240px] sm:w-[270px] rounded-[38px] p-2.5 bg-neutral-900 border-2 border-neutral-800 shadow-[0_20px_50px_rgba(0,0,0,0.18)] transition-transform duration-300 group-hover:scale-[1.02] flex flex-col justify-between">
                      <div className="w-20 h-3.5 bg-neutral-950 rounded-full mx-auto mb-2 flex items-center justify-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-neutral-800" />
                      </div>

                      <div className={`rounded-[28px] overflow-hidden bg-neutral-950 ${study.screenAspect} w-full flex items-center justify-center`}>
                        <img
                          src={study.image}
                          alt={study.title}
                          className="w-full h-full object-cover object-top"
                          loading="lazy"
                        />
                      </div>

                      <div className="w-24 h-1 bg-neutral-700 rounded-full mx-auto mt-2.5" />
                    </div>
                  </div>
                </div>

                {/* Showcase Copy */}
                <div className={`lg:col-span-5 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-mono text-xs uppercase tracking-wider font-semibold text-[#0052FF]">
                      {study.eyebrow}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-[#0A0A0A] tracking-tight leading-snug">
                    {study.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-[#525252] leading-relaxed">
                    {study.hook}
                  </p>

                  <ul className="space-y-2.5 my-6 py-5 border-y border-neutral-200/80">
                    {study.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-700">
                        <Check size={15} className="text-[#059669] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-1.5 mb-6">
                    {study.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs px-2.5 py-0.5 rounded bg-neutral-100 text-neutral-700 border border-neutral-200/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-5">
                    <Link
                      to={`/work/${study.id}`}
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0A0A0A] hover:text-[#0052FF] transition-all py-1"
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
                        className="inline-flex items-center gap-1 text-xs font-mono text-neutral-500 hover:text-[#0A0A0A] transition-colors py-1"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight size={13} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Mid-Page Conversion Strip */}
        <div className="mt-16 p-7 sm:p-10 rounded-2xl bg-[#09090B] text-white flex flex-col md:flex-row md:items-center justify-between gap-6 border border-white/[0.08]">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Have a project in mind?
            </h3>
            <p className="text-sm text-zinc-400 mt-1.5 max-w-lg leading-relaxed">
              Send us a quick brief or message us on WhatsApp to discuss your product, or browse our build playbook.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <button
              onClick={() => handleScroll('#contact')}
              className="px-5 py-3 rounded-xl bg-white text-[#0A0A0A] font-semibold text-sm hover:bg-neutral-100 transition-colors flex items-center gap-2 cursor-pointer active:scale-[0.98]"
            >
              <span>Send a Project Brief</span>
              <ArrowRight size={15} />
            </button>
            <button
              onClick={() => setShowPlaybook(true)}
              className="text-sm font-medium text-zinc-400 hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
            >
              <FileText size={14} />
              <span>View Playbook</span>
            </button>
          </div>
        </div>
      </div>

      {showPlaybook && (
        <ArchitecturePlaybookModal
          onClose={() => setShowPlaybook(false)}
          onBookCall={() => handleScroll('#contact')}
        />
      )}
    </section>
  )
}

export default CaseStudies

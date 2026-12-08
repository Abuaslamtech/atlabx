import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { caseStudies } from '../data/caseStudies'

const CaseStudyPage = () => {
  const { id } = useParams()
  const study = caseStudies.find((s) => s.id === id)

  if (!study) {
    return <Navigate to="/work" replace />
  }

  return (
    <article className="pt-32 pb-24 md:pt-40 md:pb-32 bg-[#FAFAFA] min-h-screen">
      <div className="container-xl max-w-5xl">
        <Link
          to="/work"
          className="inline-flex items-center gap-2 font-mono text-xs text-neutral-500 hover:text-[#0A0A0A] transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          <span>Back to All Projects</span>
        </Link>

        {/* Header */}
        <div className="pb-10 border-b border-neutral-200">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="font-mono text-xs uppercase tracking-wider font-semibold text-[#0052FF]">
              {study.eyebrow}
            </span>
            <span className="text-neutral-300">·</span>
            <span className="font-mono text-xs text-neutral-600">{study.client}</span>
            <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-medium">
              {study.liveStatus}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold text-[#0A0A0A] tracking-[-0.03em] leading-tight">
            {study.title}
          </h1>

          <p className="mt-4 text-base sm:text-xl text-[#525252] leading-relaxed max-w-3xl">
            {study.hook}
          </p>

          {/* Live Links */}
          {(study.links?.length > 0 || study.upcomingNote) && (
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {study.links?.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0A0A0A] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={15} className="text-neutral-300" />
                </a>
              ))}
              {study.upcomingNote && (
                <span className="font-mono text-xs text-neutral-500 px-3 py-2 rounded-xl bg-neutral-100 border border-neutral-200">
                  {study.upcomingNote}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Visual Preview */}
        <div
          className={`my-12 rounded-3xl ${study.canvasBg || 'bg-[#F4F4F5]'} border ${study.borderColor || 'border-[#E4E4E7]'} p-6 sm:p-12 flex items-center justify-center`}
        >
          {study.image ? (
            study.frameType === 'desktop' ? (
              <div className="w-full max-w-3xl rounded-2xl bg-white border border-neutral-200 shadow-lg overflow-hidden">
                <div className="h-7 bg-neutral-100 border-b border-neutral-200 px-3.5 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
                </div>
                <img
                  src={study.image}
                  alt={study.title}
                  className="w-full h-auto block"
                />
              </div>
            ) : (
              <div className="w-[240px] sm:w-[270px] rounded-[38px] p-2.5 bg-neutral-900 border-2 border-neutral-800 shadow-[0_20px_50px_rgba(0,0,0,0.18)] flex flex-col justify-between">
                <div className="w-20 h-3.5 bg-neutral-950 rounded-full mx-auto mb-2 flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-800" />
                </div>
                <div className={`rounded-[28px] overflow-hidden bg-neutral-950 ${study.screenAspect} w-full`}>
                  <img
                    src={study.image}
                    alt={study.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="w-24 h-1 bg-neutral-700 rounded-full mx-auto mt-2.5" />
              </div>
            )
          ) : (
            <div className="w-full max-w-2xl rounded-2xl bg-white border border-neutral-200 shadow-lg overflow-hidden">
              <div className="h-7 bg-neutral-100 border-b border-neutral-200 px-3.5 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
                </div>
                <span className="font-mono text-[10px] text-emerald-700 font-medium">
                  {study.liveStatus}
                </span>
              </div>
              <div className="p-6 space-y-2.5">
                {study.diagramSteps.map((step) => (
                  <div
                    key={step.step}
                    className="px-4 py-3 rounded-xl bg-[#FAFAFA] border border-neutral-200/80 flex items-center gap-3.5"
                  >
                    <span className="font-mono text-xs font-bold text-[#0052FF] shrink-0">
                      {step.step}
                    </span>
                    <div>
                      <span className="text-sm font-semibold text-[#0A0A0A] block">
                        {step.node}
                      </span>
                      <span className="text-xs text-[#525252] block">
                        {step.role}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Overview & Challenge */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 py-10 border-t border-neutral-200">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold mb-3">
              Overview
            </h2>
            <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
              {study.executiveSummary}
            </p>
          </div>
          <div>
            <h2 className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold mb-3">
              The Challenge
            </h2>
            <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
              {study.problem}
            </p>
          </div>
        </div>

        {/* What We Built */}
        <div className="py-10 border-t border-neutral-200">
          <h2 className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold mb-5">
            What We Built
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {study.architecturalSolution.map((point) => (
              <li
                key={point}
                className="p-4 rounded-xl bg-white border border-neutral-200 flex items-start gap-3 text-sm text-neutral-700 leading-relaxed"
              >
                <CheckCircle2 size={17} className="text-[#059669] shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* System Flow & Decisions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 py-10 border-t border-neutral-200">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold mb-4">
              System Flow
            </h2>
            <div className="space-y-2.5">
              {study.diagramSteps.map((node) => (
                <div
                  key={node.step}
                  className="p-3.5 rounded-xl bg-white border border-neutral-200 flex items-start gap-3"
                >
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-neutral-100 text-[#0A0A0A] font-bold shrink-0">
                    {node.step}
                  </span>
                  <div>
                    <span className="text-sm font-semibold text-[#0A0A0A] block">{node.node}</span>
                    <span className="text-xs text-[#525252] block mt-0.5">{node.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold mb-4">
              Key Technical Decisions
            </h2>
            <div className="space-y-3">
              {study.tradeOffs.map((t) => (
                <div key={t.decision} className="p-4 rounded-xl bg-white border border-neutral-200">
                  <span className="font-mono text-xs font-bold text-[#0A0A0A] block mb-1.5">
                    {t.decision}
                  </span>
                  <p className="text-sm text-[#525252] leading-relaxed">
                    {t.rationale}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-neutral-200">
              <span className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold block mb-3">
                Tech Stack
              </span>
              <div className="flex flex-wrap gap-2">
                {study.stack.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-xs px-2.5 py-1 rounded-md bg-white text-neutral-700 border border-neutral-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-6 p-7 sm:p-10 rounded-2xl bg-[#09090B] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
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
    </article>
  )
}

export default CaseStudyPage

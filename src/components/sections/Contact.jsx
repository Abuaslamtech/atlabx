import { useState } from 'react'
import { ArrowRight, CheckCircle2, MessageSquare, Mail } from 'lucide-react'

const API_BASE = import.meta.env.PUBLIC_API_URL || import.meta.env.VITE_API_URL || ''

export const Contact = () => {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleChange = (e) => {
    setError('')
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        const msg = Array.isArray(data.message) ? data.message[0] : data.message || data.error
        throw new Error(msg || 'Failed to send brief. Please email hello@atlabx.com directly.')
      }
      setSubmitted(true)
      setFormData({ name: '', email: '', message: '' })
    } catch (err) {
      setError(err.message || 'Unable to send brief right now. Please email hello@atlabx.com directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-[72px] py-20 md:py-28 bg-[#09090B] text-white border-t border-white/[0.08] relative overflow-hidden"
    >
      {/* Subtle architectural grid matching Engineering Standards */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />

      <div className="container-xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* ── Left ── */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <span className="font-mono text-xs font-semibold tracking-widest uppercase text-blue-400 block mb-3">
                [ 05 / Contact ]
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-[-0.03em] leading-[1.08]">
                Let's talk about{' '}
                <span className="text-zinc-400">your project.</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-md">
              Message us on WhatsApp or send a brief. A senior engineer will get back to you the same day.
            </p>

            {/* Direct Channels */}
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center lg:items-stretch xl:items-center gap-3 pt-1">
              <a
                href="https://wa.me/2347012621296"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-white text-[#09090B] text-sm font-semibold hover:bg-neutral-100 active:scale-[0.98] transition-all duration-150"
              >
                <MessageSquare size={15} className="text-emerald-600" />
                <span>Message on WhatsApp</span>
                <ArrowRight
                  size={14}
                  className="text-neutral-500 group-hover:translate-x-0.5 transition-transform duration-150"
                />
              </a>

              <a
                href="mailto:hello@atlabx.com"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-white/15 bg-white/[0.03] text-sm font-medium text-zinc-200 hover:bg-white/[0.08] hover:border-white/25 transition-all duration-150"
              >
                <Mail size={15} className="text-zinc-400" />
                <span>hello@atlabx.com</span>
              </a>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 pt-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for new projects · NDA on request</span>
            </div>
          </div>

          {/* ── Right — form ── */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white/[0.025] border border-white/10 backdrop-blur-xs overflow-hidden">
              {submitted ? (
                <div className="p-10 sm:p-12 text-center">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mx-auto mb-5">
                    <CheckCircle2 size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-white tracking-tight mb-2">
                    Brief received.
                  </h3>
                  <p className="text-sm text-zinc-400 max-w-xs mx-auto leading-relaxed">
                    Expect a reply with concrete technical feedback within one business day.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-xs font-mono text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    Send another →
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
                  {error && (
                    <div role="alert" className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300 mb-2">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full h-11 px-3.5 rounded-xl bg-black/40 border border-white/[0.12] hover:border-white/25 text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-white/50 transition-colors duration-150"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300 mb-2">
                        Work email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className="w-full h-11 px-3.5 rounded-xl bg-black/40 border border-white/[0.12] hover:border-white/25 text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-white/50 transition-colors duration-150"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300 mb-2">
                      Project brief
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us what you're building, your timeline, and what you need help with."
                      className="w-full px-3.5 py-3 rounded-xl bg-black/40 border border-white/[0.12] hover:border-white/25 text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-white/50 transition-colors duration-150 resize-none leading-relaxed"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full h-11 rounded-xl bg-white text-[#09090B] font-semibold text-sm hover:bg-neutral-100 active:scale-[0.99] transition-all duration-150 inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <span className="text-neutral-600">Sending…</span>
                    ) : (
                      <>
                        <span>Send brief</span>
                        <ArrowRight size={15} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact

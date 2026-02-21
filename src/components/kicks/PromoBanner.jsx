import { useState } from 'react'

export default function PromoBanner() {
  const [email, setEmail] = useState('')

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="rounded-xl sm:rounded-2xl bg-[#2563eb] p-6 sm:p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="min-w-0">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight mb-1">
            JOIN OUR KICKSPLUS CLUB & GET 15% OFF
          </h2>
          <p className="text-white/90 text-sm mb-4">
            Sign up for free! Join the community.
          </p>
          <form
            className="flex flex-col sm:flex-row flex-wrap gap-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-xl bg-white/20 placeholder:text-white/80 text-white px-4 py-2.5 w-full sm:min-w-[200px] border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 text-base"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#2d2d2d] text-white font-semibold px-5 py-2.5 touch-manipulation w-full sm:w-auto"
            >
              JOIN
            </button>
          </form>
        </div>
        <div className="text-white font-bold text-2xl sm:text-3xl tracking-tight flex items-center shrink-0">
          K<span className="relative inline-block">i<span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#f97316]" /></span>CKS
        </div>
      </div>
    </section>
  )
}

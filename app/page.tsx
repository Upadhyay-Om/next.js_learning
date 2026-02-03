import Link from "next/link"
import { ShaderAnimation } from "@/components/ui/shader-animation"
import { ArrowRight } from "lucide-react"

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* Shader Background */}
      <div className="absolute inset-0 z-0">
        <ShaderAnimation />
      </div>

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-black/60 to-transparent" />

      {/* Noise Texture Overlay */}
      <div className="absolute inset-0 z-10 bg-noise pointer-events-none" />

      {/* Top Navigation */}
      <header className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-6 py-5 md:px-12">
        <div className="text-lg font-bold text-white tracking-tight">
          ExpenseTracker
        </div>
        <Link
          href="/dashboard"
          className="group inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20 border border-white/10"
        >
          <span>Sign In</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
      </header>

      {/* Center Content */}
      <div className="relative z-20 flex min-h-screen flex-col items-center justify-center px-6">
        <div className="max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-purple-500"></span>
            </span>
            <span className="text-sm font-medium text-white/70">Now tracking $2.4M+ in expenses</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl font-bold tracking-tighter sm:text-7xl md:text-8xl">
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/40">
              Master Your
            </span>
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400">
              Wealth.
            </span>
          </h1>

          {/* Subtext */}
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/50 sm:text-xl">
            The definitive tool for expense tracking. Beautiful insights, 
            powerful analytics, zero complexity.
          </p>

          {/* CTA Buttons */}
          <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            {/* Primary Button - High Contrast */}
            <Link
              href="/dashboard"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-black transition-all duration-300 hover:bg-white/90 hover:shadow-xl hover:shadow-white/10"
            >
              <span>Enter Dashboard</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            {/* Secondary Button - Ghost */}
            <Link
              href="/dashboard/transactions"
              className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-medium text-white transition-all duration-200 hover:bg-white/10"
            >
              <span>View Transactions</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Footer Stats - Anchored at Bottom */}
      <div className="absolute bottom-10 left-0 right-0 z-20 flex justify-center gap-8 sm:gap-12 text-center px-6">
        <div>
          <p className="text-2xl font-bold text-white">12K+</p>
          <p className="text-xs sm:text-sm text-white/40">Active Users</p>
        </div>
        <div className="h-12 w-px bg-white/10" />
        <div>
          <p className="text-2xl font-bold text-white">$2.4M</p>
          <p className="text-xs sm:text-sm text-white/40">Tracked</p>
        </div>
        <div className="h-12 w-px bg-white/10" />
        <div>
          <p className="text-2xl font-bold text-white">99.9%</p>
          <p className="text-xs sm:text-sm text-white/40">Uptime</p>
        </div>
      </div>
    </div>
  )
}

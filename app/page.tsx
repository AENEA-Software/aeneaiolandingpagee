import Link from "next/link"
import Image from "next/image"

export default function Home() {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center px-6 py-8">
      <header className="mt-12 animate-fade-in text-center">
        <Image
          src="/images/aenea-logo.jpeg"
          alt="AENEA"
          width={200}
          height={50}
          className="h-12 w-auto"
          priority
        />
        <h1 className="sr-only">Aenea - Healthcare AI & Neoformic</h1>
      </header>

      <section
        aria-label="Aenea Products"
        className="flex-1 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16"
      >
        {/* Aenea for Healthcare */}
        <Link
          href="https://aeneaai.com"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col items-center gap-4 p-8 rounded-2xl transition-all duration-500 hover:bg-black/5 animate-slide-up [animation-delay:0.1s] opacity-0 [animation-fill-mode:forwards]"
          aria-label="Aenea for Healthcare - Summarize your charts with our tool at aeneaai.com"
        >
          <div className="w-24 h-24 rounded-2xl flex items-center justify-center overflow-hidden group-hover:scale-105 transition-all duration-300">
            <Image
              src="/images/healthcare-icon.png"
              alt="Aenea Healthcare AI Logo"
              width={96}
              height={96}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-center">
            <h2 className="text-lg font-medium text-black group-hover:tracking-wider transition-all duration-300">
              Aenea for Healthcare
            </h2>
            <p className="text-sm text-gray-600 mt-2 max-w-xs">Summarize your charts with our tool.</p>
            <p className="text-sm text-gray-500 mt-1">aeneaai.com</p>
          </div>
          <div className="h-0.5 w-0 bg-black group-hover:w-full transition-all duration-500" />
        </Link>

        {/* Aenea Mind (coming soon) */}
        <div
          className="group flex flex-col items-center gap-4 p-8 rounded-2xl transition-all duration-500 hover:bg-black/5 animate-slide-up [animation-delay:0.15s] opacity-0 [animation-fill-mode:forwards]"
          aria-label="Aenea Mind - Mental health app launching mid-2027"
        >
          <div className="w-24 h-24 rounded-2xl flex items-center justify-center overflow-hidden group-hover:scale-105 transition-all duration-300">
            <Image
              src="/images/mind-icon.svg"
              alt="Aenea Mind Mental Health App Logo"
              width={96}
              height={96}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-center">
            <h2 className="text-lg font-medium text-black group-hover:tracking-wider transition-all duration-300">
              Aenea Mind
            </h2>
            <p className="text-sm text-gray-600 mt-2 max-w-xs">Your companion for mental health and wellbeing.</p>
            <span className="inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium text-violet-700 bg-violet-50 border border-violet-200">
              Launching mid-2027
            </span>
          </div>
          <div className="h-0.5 w-0 bg-black group-hover:w-full transition-all duration-500" />
        </div>

        {/* Neoformic */}
        <div
          className="group flex flex-col items-center gap-4 p-8 rounded-2xl transition-all duration-500 hover:bg-black/5 animate-slide-up [animation-delay:0.2s] opacity-0 [animation-fill-mode:forwards]"
          aria-label="Neoformic by Aenea - Under revision, not available"
        >
          <div className="w-24 h-24 rounded-2xl flex items-center justify-center overflow-hidden group-hover:scale-105 transition-all duration-300">
            <Image
              src="/images/neoformic-icon.png"
              alt="Neoformic AI Platform Logo"
              width={96}
              height={96}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-center">
            <h2 className="text-lg font-medium text-black group-hover:tracking-wider transition-all duration-300">
              Neoformic by Aenea
            </h2>
            <p className="text-sm text-gray-600 mt-2 max-w-xs">Pay your state annual registration with us.</p>
            <span className="inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200">
              Under revision · Not available
            </span>
          </div>
          <div className="h-0.5 w-0 bg-black group-hover:w-full transition-all duration-500" />
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-400 text-sm animate-fade-in [animation-delay:0.5s] opacity-0 [animation-fill-mode:forwards]">
        <p>
          © {new Date().getFullYear()} AENEA AI, Inc. All rights reserved.
        </p>
      </footer>
    </main>
  )
}

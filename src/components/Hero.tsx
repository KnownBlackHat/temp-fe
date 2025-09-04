import React from 'react'

function Hero() {
    return (
        <section className="relative overflow-hidden bg-black text-white pt-28 pb-24">
            {/* Diagonal glow like the design */}
            <div className="pointer-events-none absolute -left-56 -top-40 h-[44rem] w-[56rem] rotate-[-25deg] rounded-full bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-400 opacity-30 blur-3xl" />
            <div className="mx-auto max-w-7xl px-4 text-center">
                {/* Title */}
                <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tight">
                    We’re revolutionizing
                    <span className="block text-white">CyberSecurity.</span>
                </h1>
                {/* Subtitle line */}
                <p className="mt-4 text-sm md:text-base text-white/70">
                    We’re your go-to partner for cutting-edge cybersecurity solutions.
                </p>

                {/* CTA row */}
                <div className="mt-8 flex flex-col items-center gap-4">
                    <button className="inline-flex items-center gap-2 rounded-full bg-white text-black px-5 py-2 text-sm font-semibold shadow">
                        Wanna talk to Niva?
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-black text-white">↗</span>
                    </button>

                    {/* Avatars + text */}
                    <div className="flex items-center gap-3">
                        <div className="flex -space-x-3">
                            {["#fca5a5","#fde047","#60a5fa","#c084fc","#34d399"].map((c, idx) => (
                                <div key={idx} className="h-8 w-8 rounded-full ring-2 ring-black" style={{ backgroundColor: c }} />
                            ))}
                        </div>
                        <div className="text-left">
                            <div className="text-xs text-white/80">+ 50 more</div>
                            <div className="text-xs text-white/60">trusted clients</div>
                        </div>
                    </div>
                </div>

                {/* About / cards container */}
                <div className="mt-12 w-full max-w-5xl mx-auto rounded-2xl border border-white/10 bg-[rgba(20,20,20,0.65)] p-6 md:p-8 text-left relative overflow-hidden">
                    {/* diagonal glow */}
                    <div className="pointer-events-none absolute -right-40 -top-24 h-[36rem] w-[46rem] rotate-[-10deg] rounded-full bg-gradient-to-r from-indigo-700 via-blue-500 to-cyan-400 opacity-40 blur-3xl" />

                    {/* Top content */}
                    <div className="relative grid gap-6 md:grid-cols-2 md:items-start">
                        <div className="text-white text-lg md:text-xl font-medium">About our team</div>
                        <div className="text-[13px] leading-6 text-white/80">
                            At <span className="text-cyan-300">Cybergenix Security</span>, we believe that securing today’s digital
                            environment is just the beginning. Our <span className="text-cyan-300">proactive measures</span> and
                            <span className="text-cyan-300"> advanced technologies</span> are designed to defend against current threats while
                            anticipating <span className="text-cyan-300">future risks</span>.
                        </div>
                        <div className="md:col-start-2">
                            <button className="inline-flex items-center gap-2 rounded-full bg-white text-black px-5 py-2 text-sm font-semibold shadow">
                                Work with us
                            </button>
                        </div>
                    </div>

                    {/* Cards */}
                    <div className="relative mt-8 grid gap-6 md:grid-cols-3 justify-center">
                        {[1, 2, 3].map((i) => (
                            <div
                                key={i}
                                className="group w-full max-w-[300px] mx-auto rounded-2xl bg-gradient-to-b from-white/8 to-transparent p-[1px] shadow-[0_0_0_1px_rgba(59,130,246,0.25)] hover:shadow-[0_0_0_1px_rgba(59,130,246,0.45)] transition"
                            >
                                <div className="rounded-2xl bg-[#121212]/90 p-6 min-h-[320px] md:min-h-[360px] flex flex-col">
                                    <div className="text-[10px] text-white/40 mb-3">01</div>
                                    <h3 className="font-semibold mb-2 text-[18px]">Smart development</h3>
                                    <p className="text-white/70 text-sm mt-1 leading-6">
                                        Our mission is threefold: to protect the digital world from an ever-expanding
                                        array of cyber threats, to safeguard the future by equipping.
                                    </p>
                                    <div className="mt-auto" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero



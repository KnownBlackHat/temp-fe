import React from 'react'

function ServiceCards() {
    return (
        <section id="services" className="relative overflow-hidden bg-black text-white py-24">
            {/* top-right glow */}
            <div className="pointer-events-none absolute -right-40 -top-32 h-[36rem] w-[50rem] rotate-[20deg] rounded-[6rem] bg-gradient-to-b from-indigo-700 via-blue-600 to-cyan-400 opacity-40 blur-3xl" />

            <div className="relative mx-auto max-w-6xl px-4 text-center">
                <h2 className="text-3xl md:text-6xl font-extrabold">Services. But not the Usuals.</h2>
                <p className="mt-2 text-white/70 text-[30px] md:text-[30px]">Take a look at the offerings that we have for you.</p>

                {/* Tabs */}
                <div className="mt-6 inline-flex items-center rounded-full bg-white p-1">
                    <button className="px-5 py-2 rounded-full bg-indigo-600 text-white text-sm font-semibold shadow">Subscription</button>
                    <button className="px-5 py-2 rounded-full text-black text-sm font-semibold">Custom</button>
                </div>

                {/* Card mock */}
                <div className="mt-10 flex justify-center">
                    <div className="w-full max-w-[760px] min-h-[460px] md:min-h-[520px] rounded-2xl border border-white/20 bg-black/70 px-8 md:px-10 pt-20 md:pt-24 pb-8 text-left shadow-[0_0_60px_rgba(0,0,0,0.45)] flex flex-col">
                        {/* window controls */}
                        <div className="flex items-center gap-2 mb-6">
                            <span className="h-3 w-3 rounded-full bg-red-400/70" />
                            <span className="h-3 w-3 rounded-full bg-yellow-300/70" />
                            <span className="h-3 w-3 rounded-full bg-green-400/70" />
                        </div>

                        {/* header row inside card */}
                        <div className="flex items-start justify-between gap-6">
                            <div className="text-2xl md:text-3xl font-semibold leading-8 md:leading-9 max-w-[65%]">
                                Subscription based model based chat assistant with all new features.
                            </div>
                            <button className="shrink-0 inline-flex items-center gap-2 rounded-full bg-white text-black px-5 py-2.5 font-semibold">
                                Try Now
                                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-white">↗</span>
                            </button>
                        </div>

                        {/* glowing divider */}
                        <div className="mt-8 h-[3px] w-full bg-gradient-to-r from-transparent via-blue-500 to-transparent" />

                        {/* features row fills width */}
                        <div className="mt-8 grid grid-cols-3 gap-8 text-[13px] leading-6 text-white/80 flex-1">
                            <div className="pr-4">
                                <div className="mb-3 h-9 w-9 rounded bg-white/20" />
                                Get you a strong, highly-optimized, on-brand experience.
                            </div>
                            <div className="pr-4">
                                <div className="mb-3 h-9 w-9 rounded bg-white/20" />
                                Audit your current stack, and close clear loopholes.
                            </div>
                            <div className="pr-4">
                                <div className="mb-3 h-9 w-9 rounded bg-white/20" />
                                Incorporate custom tools, data, new features, and anything you need.
                            </div>
                        </div>
                        <div className="mt-auto" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ServiceCards



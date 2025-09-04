import React from 'react'

function ProcessSection() {
    return (
        <section className='relative min-h-screen min-w-screen flex items-center justify-center'>
            <div id="process" className="absolute overflow-hidden bg-black text-white min-h-screen min-w-screen bg-[url('bg.png')] bg-cover  bg-center rotate-x-180 ">
                {/* sweeping gradient ribbon */}
            </div>

            <section className='flex items-center justify-center'>

                <div className="relative mx-auto max-w-7xl px-4">
                    <h2 className="text-2xl md:text-4xl font-extrabold leading-tight max-w-5xl">
                        You don’t need to see us to know we’re working. Our process is
                        <span className="text-white"> silent.</span> Our output — loud and clear. Client-first means frictionless
                        work. Just aligned teams, focused on your <span className="text-white">next release.</span>
                    </h2>

                    {/* stats row with bracket corners */}
                    <div className="mt-16 grid gap-10 md:grid-cols-3">
                        {[
                            { n: '10', labelTop: '01', sub: 'projects completed' },
                            { n: '98%', labelTop: '01', sub: 'Client satisfaction rate' },
                            { n: '10+ Devs', labelTop: '01', sub: 'Our talent pool for your success.' },
                        ].map((s) => (
                            <div key={s.sub} className="relative px-6 py-10">
                                {/* corner brackets */}
                                <div className="pointer-events-none absolute inset-0">
                                    <div className="absolute left-3 top-3 h-5 w-5 border-l border-t border-white/40 rounded-tl" />
                                    <div className="absolute right-3 top-3 h-5 w-5 border-r border-t border-white/40 rounded-tr" />
                                    <div className="absolute left-3 bottom-3 h-5 w-5 border-l border-b border-white/40 rounded-bl" />
                                    <div className="absolute right-3 bottom-3 h-5 w-5 border-r border-b border-white/40 rounded-br" />
                                </div>
                                <div className="text-[10px] text-white/60">{s.labelTop}</div>
                                <div className="mt-4 text-5xl font-extrabold">{s.n}</div>
                                <div className="mt-2 text-white/70 text-sm">{s.sub}</div>
                            </div>
                        ))}
                    </div>

                    {/* CTA button */}
                    <div className="mt-10 flex justify-center">
                        <button className="inline-flex items-center gap-2 rounded-full bg-white text-black px-6 py-2 font-semibold">
                            Know more
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-black text-white">↗</span>
                        </button>
                    </div>
                </div>
            </section>
        </section>
    )
}

export default ProcessSection



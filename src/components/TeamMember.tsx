import React from 'react'

function TeamMember() {
    return (
        <section className='relative min-h-screen min-w-screen flex items-center justify-center py-24'>
            <div id="process" className="absolute overflow-hidden bg-black text-white min-h-screen min-w-screen bg-[url('bg.png')] bg-cover  bg-center rotate-x-180 ">
                {/* sweeping gradient ribbon */}
            </div>
            <section id="team" className="">
                {/* grid horizon background */}
                <div className="relative mx-auto max-w-6xl px-4">
                    {/* pill label */}
                    <div className="mx-auto w-max rounded-full bg-white/10 px-3 py-1 text-xs text-white/80 mb-4">Our team</div>
                    <h3 className="text-center text-3xl md:text-6xl font-extrabold leading-tight">
                        Meet our power-packed,
                        <br className="hidden md:block" /> dynamic tech squad!
                    </h3>

                    {/* card */}
                    <div className="mt-12 rounded-2xl border border-white/20 bg-black/60 p-6 md:p-10">
                        <div className="flex flex-col md:flex-row items-start gap-8">
                            {/* image placeholder - keep as is until PNG provided */}
                            <div className="relative shrink-0">
                                <img className="h-[260px] w-[260px] border-1 md:h-[300px] md:w-[300px] rounded-full bg-white/10" src="https://media.licdn.com/dms/image/v2/D4D03AQGJwtgEu4RQ6Q/profile-displayphoto-scale_200_200/B4DZjhpdq3GQAc-/0/1756132400571?e=1759968000&v=beta&t=QagHqRnTbqR3aa-VVZigfcum98lWVg5GoTyayfAMGQs" />
                            </div>
                            <div className="flex-1">
                                <div className="text-3xl md:text-5xl font-extrabold">Kumar Tejaswee</div>
                                <div className="mt-1 text-white/70 italic">Chief Technology Officer</div>
                                <p className="mt-5 text-white/80 leading-7 text-sm md:text-base max-w-3xl">
                                    Kumar Tejaswee serves as the CTO (Chief Technology Officer) of Cybergenix Security Pvt. Ltd., leading the company’s technological vision and innovation. With expertise in cutting-edge technologies and cybersecurity solutions, Tejaswee drives the development of advanced AI-driven tools and ensures the technical infrastructure aligns with the company’s strategic goals.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </section>
    )
}

export default TeamMember



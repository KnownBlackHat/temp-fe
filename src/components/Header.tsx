import React from 'react'

function Header() {
    return (
        <header className="w-full fixed top-0 left-0 z-50 bg-black/60 backdrop-blur border-b border-white/10">
            <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between text-white">
                {/* Logo */}
                <a href="#" className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-md bg-gradient-to-br from-cyan-400 to-blue-600" />
                    <div className="leading-tight">

                        
                    </div>
                </a>

                {/* Nav */}
                <nav className="hidden md:flex items-center gap-3 text-sm">
                    {['Home','About','Team','Services','Pricing','Contact'].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="px-4 py-1.5 rounded-full bg-white/10 text-white/80 hover:text-white hover:bg-white/20 transition"
                        >
                            {item}
                        </a>
                    ))}
                </nav>

                {/* Explore Us Button */}
                <button className="px-5 py-2 rounded-full bg-white text-black text-sm font-semibold shadow-sm">
                    Explore Us
                </button>
            </div>
        </header>
    )
}

export default Header



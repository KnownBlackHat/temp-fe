import React from 'react'

function Header() {
    return (
        <header className="w-full fixed top-0 left-0 z-50  items-center justify-center flex">
            <div className="py-3 w-full flex items-center mx-6 justify-between text-white">
                {/* Logo */}
                <a href="#" className="flex items-center gap-2">
                    <img className="rounded-full size-20" src='logo.png' />
                </a>

                <nav className="hidden md:flex items-center bg-[#4C4C4C]/80 rounded-xl border-1 gap-3 text-sm">
                    {['Home', 'Team', 'Services', 'Contact'].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="px-4 py-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/20 transition"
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



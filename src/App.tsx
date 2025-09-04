import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ProcessSection from './components/ProcessSection'
import ServiceCards from './components/ServiceCards'
import TeamMember from './components/TeamMember'
import Pricing from './components/Pricing'
import Niva from './components/Niva'
import Footer from './components/Footer'

function App() {
    return (
        <div className="relative min-h-screen bg-black text-white overflow-hidden">
            {/* thin gradient ribbons across the page */}
            {/*<div className="pointer-events-none absolute -left-20 top-28 h-[12px] w-[130vw] rotate-[-18deg] bg-gradient-to-r from-cyan-300 via-blue-500 to-indigo-700 opacity-60 blur-sm" />
            <div className="pointer-events-none absolute -right-24 top-[60%] h-[12px] w-[140vw] rotate-[16deg] bg-gradient-to-r from-indigo-700 via-blue-500 to-cyan-300 opacity-60 blur-sm" />
            */}
            <Header />
            <main className="relative">
                <Hero />
                <ProcessSection />
                <ServiceCards />
                {/*<Pricing />*/}
                {/*<Niva />*/}
                <TeamMember />
            </main>
            <Footer />
        </div>
    )
}

export default App

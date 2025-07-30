"use client"

import Hero from "@/components/pages/Home/HeroSection";
import MajorsSection from "@/components/pages/Majors/MajorsSection";

export default function Majors() {
    return (
        <div className="max-w-7xl mx-auto">
            <Hero />
            <MajorsSection />
        </div>
    );
}
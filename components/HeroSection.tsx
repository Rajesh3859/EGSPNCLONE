"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const SLIDES = [
    {
        image: "/images/building.jpg",
        title: "Welcome to Nursing College",
        subtitle: "Empowering the Next Generation of Healthcare Professionals",
    },
    {
        image: "/images/inner.jpeg",
        title: "Admissions Open for 2026",
        subtitle: "Join our comprehensive programs and start your medical journey today.",
    },
    {
        image: "/images/statue.jfif",
        title: "State of the Art Facilities",
        subtitle: "Learn in modern simulation labs with experienced faculty.",
    }
];

const HeroSection = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
    };

    // Auto-advance slides every 5 seconds
    useEffect(() => {
        const timer = setInterval(() => {
            nextSlide();
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative h-[80vh] min-h-[600px] w-full overflow-hidden flex items-center justify-center bg-gray-900">
            {/* Slides */}
            {SLIDES.map((slide, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
                        }`}
                >
                    {/* Background Image */}
                    <div
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-10000 ease-out"
                        style={{
                            backgroundImage: `url(${slide.image})`,
                            transform: index === currentSlide ? "scale(1.05)" : "scale(1)"
                        }}
                    >
                        {/* Overlays for readability */}
                        <div className="absolute inset-0 bg-blue-900/30 mix-blend-multiply" />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-black/20" />
                    </div>

                    {/* Content */}
                    <div className={`absolute inset-0 flex flex-col items-center justify-center text-center px-4 transition-all duration-1000 delay-200 ${index === currentSlide ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"}`}>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 drop-shadow-lg tracking-tight max-w-4xl leading-tight">
                            {slide.title}
                        </h1>
                        <p className="text-xl md:text-2xl text-blue-50 mb-10 max-w-2xl drop-shadow-md font-light leading-relaxed">
                            {slide.subtitle}
                        </p>
                        <Link
                            href="/admissions"
                            className="bg-blue-600 hover:bg-blue-500 text-white font-semibold text-lg px-10 py-4 rounded-full shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.7)] transform hover:-translate-y-1 transition-all duration-300 z-20 ring-4 ring-blue-600/30"
                        >
                            Apply Now
                        </Link>
                    </div>
                </div>
            ))}

            {/* Navigation Buttons */}
            <button
                onClick={prevSlide}
                className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/20 hover:bg-white/20 text-white backdrop-blur-md transition-all focus:outline-none ring-1 ring-white/30 hover:ring-white/60"
                aria-label="Previous slide"
            >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
            </button>

            <button
                onClick={nextSlide}
                className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/20 hover:bg-white/20 text-white backdrop-blur-md transition-all focus:outline-none ring-1 ring-white/30 hover:ring-white/60"
                aria-label="Next slide"
            >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </button>

            {/* Dots Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-3">
                {SLIDES.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`transition-all duration-300 rounded-full ${index === currentSlide ? "w-8 h-3 bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]" : "w-3 h-3 bg-white/50 hover:bg-white/80"
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
};

export default HeroSection;
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const NAV_LINKS = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Courses", href: "/courses" },
    { name: "Admissions", href: "/admissions" },
    { name: "Faculty", href: "/faculty" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full flex flex-col shadow-md">
            <nav className="bg-white text-gray-600 p-4 relative z-50">
                <div className="container mx-auto flex justify-between items-center">
                    {/* Logo or Title */}
                    <Link href="/" className="flex items-center">
                        <Image 
                            src="/images/egspgoi___logo.webp" 
                            alt="EGS Pillay Group of Institutions Logo" 
                            width={200} 
                            height={60} 
                            className="h-12 w-auto object-contain"
                            priority
                        />
                    </Link>

                    {/* Hamburger Icon (Mobile) */}
                    <button
                        className="md:hidden block text-gray-600 focus:outline-none hover:text-blue-600 transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle Menu"
                    >
                        {isOpen ? (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>

                    {/* Desktop Links */}
                    <div className="hidden md:flex gap-6 items-center">
                        {NAV_LINKS.map((link) => (
                            <Link key={link.href} href={link.href} className="hover:text-blue-600 transition-colors font-medium">
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Mobile Menu Overlay */}
                {isOpen && (
                    <div 
                        className="md:hidden fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
                        onClick={() => setIsOpen(false)}
                    />
                )}

                {/* Mobile Menu Sidebar */}
                <div className={`md:hidden fixed top-0 left-0 h-full w-4/5 max-w-sm bg-white shadow-2xl z-50 flex flex-col transform transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-blue-50">
                        <span className="font-bold text-xl text-blue-900 tracking-tight">Menu</span>
                        <button onClick={() => setIsOpen(false)} className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-full transition-all">
                            {/* Close Icon */}
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    
                    <div className="flex flex-col py-2 overflow-y-auto">
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="px-6 py-4 text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-all font-medium text-lg border-l-4 border-transparent hover:border-blue-600 flex items-center group"
                                onClick={() => setIsOpen(false)}
                            >
                                <span className="transform transition-transform duration-200 group-hover:translate-x-2">
                                    {link.name}
                                </span>
                            </Link>
                        ))}
                    </div>

                    <div className="mt-auto p-6 border-t border-gray-100">
                        <Link 
                            href="/admissions" 
                            className="block w-full text-center bg-blue-700 text-white py-3 rounded-lg font-semibold shadow-md hover:bg-blue-800 hover:shadow-lg transform hover:-translate-y-0.5 transition-all" 
                            onClick={() => setIsOpen(false)}
                        >
                            Apply Now
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Scrolling Ticker */}
            <div className="bg-blue-900 text-blue-100 overflow-hidden whitespace-nowrap py-2 text-sm font-medium border-b border-blue-950 relative">
                <div className="animate-marquee inline-block">
                    <span className="mx-8">🌟 <strong className="text-white">Admissions Open for 2026-2027</strong> - Apply now to secure your seat!</span>
                    <span className="mx-8">📅 <strong className="text-white">Upcoming Event:</strong> Annual Sports Meet on 15th August.</span>
                    <span className="mx-8">🎉 <strong className="text-white">Congratulations</strong> to the graduating batch of 2025!</span>
                    <span className="mx-8">🏥 <strong className="text-white">New Facility:</strong> Advanced Simulation Lab inaugurated by the Dean.</span>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
import React from 'react';
import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="bg-[#0B1120] text-gray-300 py-16 lg:py-20 relative overflow-hidden mt-0">
            {/* Decorative background elements */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-500 via-blue-500 to-purple-500"></div>
            <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-blue-900 rounded-full mix-blend-multiply filter blur-[128px] opacity-40 pointer-events-none"></div>
            <div className="absolute bottom-[-10%] left-[-5%] w-72 h-72 bg-pink-900 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 pointer-events-none"></div>
            
            <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-12 mb-16">
                    
                    {/* Brand & Goal */}
                    <div className="lg:col-span-4">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 bg-pink-500 rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-pink-500/30">
                                EG
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-white leading-tight">E.G.S. Pillay</h2>
                                <p className="text-pink-400 text-xs font-semibold uppercase tracking-widest">College of Nursing</p>
                            </div>
                        </div>
                        <p className="text-gray-400 leading-relaxed mb-8">
                            Empowering the next generation of healthcare leaders through compassionate care, clinical excellence, and continuous innovation. Dedicated to shaping the future of global healthcare since 2021.
                        </p>
                        
                        {/* Social Links */}
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-blue-900/40 border border-blue-800 flex items-center justify-center text-blue-300 hover:bg-pink-500 hover:text-white hover:border-pink-500 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(236,72,153,0.3)]">
                                <span className="sr-only">Facebook</span>
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" /></svg>
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-blue-900/40 border border-blue-800 flex items-center justify-center text-blue-300 hover:bg-pink-500 hover:text-white hover:border-pink-500 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(236,72,153,0.3)]">
                                <span className="sr-only">Twitter</span>
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-blue-900/40 border border-blue-800 flex items-center justify-center text-blue-300 hover:bg-pink-500 hover:text-white hover:border-pink-500 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(236,72,153,0.3)]">
                                <span className="sr-only">Instagram</span>
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153.555.556.9 1.11 1.152 1.772.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 01-1.152 1.772 c-.556.555-1.11.9-1.772 1.152-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 01-1.772-1.152 4.884 4.884 0 01-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.88 4.88 0 011.153-1.772A4.897 4.897 0 015.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 5a5 5 0 100 10 5 5 0 000-10zm6.5-.25a1.25 1.25 0 10-2.5 0 1.25 1.25 0 002.5 0zM12 9a3 3 0 110 6 3 3 0 010-6z"/></svg>
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-blue-900/40 border border-blue-800 flex items-center justify-center text-blue-300 hover:bg-pink-500 hover:text-white hover:border-pink-500 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(236,72,153,0.3)]">
                                <span className="sr-only">LinkedIn</span>
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="lg:col-span-2 lg:col-start-6">
                        <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                            <span className="w-2 h-2 bg-pink-500 rounded-full"></span>
                            Quick Links
                        </h3>
                        <ul className="space-y-4">
                            {['Home', 'About Us', 'Admissions', 'Campus Life', 'Alumni', 'Contact'].map((item) => (
                                <li key={item}>
                                    <Link href={`/${item.toLowerCase().replace(' ', '-')}`} className="text-gray-400 hover:text-pink-400 transition-colors duration-300 flex items-center gap-2 group">
                                        <svg className="w-4 h-4 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Academics */}
                    <div className="lg:col-span-2">
                        <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                            Academics
                        </h3>
                        <ul className="space-y-4">
                            {['B.Sc. Nursing', 'M.Sc. Nursing', 'Post Basic B.Sc.', 'Faculty & Staff', 'Library Resources'].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 flex items-center gap-2 group">
                                        <svg className="w-4 h-4 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact & Hours */}
                    <div className="lg:col-span-3">
                        <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                            Reach Us
                        </h3>
                        <ul className="space-y-5">
                            <li className="flex items-start gap-4 text-gray-400 group">
                                <div className="mt-1 w-8 h-8 rounded-full bg-blue-900/30 border border-blue-800/50 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                </div>
                                <span className="leading-relaxed">E.G.S. Pillay College of Nursing,<br/>Nagapattinam, Tamil Nadu.</span>
                            </li>
                            <li className="flex items-start gap-4 text-gray-400 group">
                                <div className="mt-1 w-8 h-8 rounded-full bg-blue-900/30 border border-blue-800/50 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                </div>
                                <span className="leading-relaxed">+91 123 456 7890<br/>admissions@egspec.org</span>
                            </li>
                            <li className="flex items-start gap-4 text-gray-400 group">
                                <div className="mt-1 w-8 h-8 rounded-full bg-blue-900/30 border border-blue-800/50 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                </div>
                                <span className="leading-relaxed">
                                    <strong className="text-gray-300 block mb-1 font-medium">Opening Hours:</strong>
                                    Mon - Sat: 8:30 AM - 5:00 PM<br/>
                                    Sunday: Closed
                                </span>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} E.G.S. Pillay College of Nursing. All Rights Reserved.
                    </p>
                    <div className="flex gap-6 text-sm text-gray-500">
                        <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
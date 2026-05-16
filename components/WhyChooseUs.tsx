import React from 'react';

const features = [
  {
    title: 'Safe Campus',
    description: 'Providing a secure and protected environment for all our students 24/7.',
    icon: (
      <svg className="w-8 h-8 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    )
  },
  {
    title: 'Outreach',
    description: 'Active community engagement and global healthcare outreach programs.',
    icon: (
      <svg className="w-8 h-8 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    title: 'Scholarships',
    description: 'Merit-based and need-based financial aid for deserving nursing candidates.',
    icon: (
      <svg className="w-8 h-8 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M12 14l9-5-9-5-9 5 9 5z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14v7" />
      </svg>
    )
  },
  {
    title: 'Center City',
    description: 'Conveniently located in the heart of the city with easy access to transport.',
    icon: (
      <svg className="w-8 h-8 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    )
  },
  {
    title: 'Facilities',
    description: 'State-of-the-art simulation labs and modern learning infrastructure.',
    icon: (
      <svg className="w-8 h-8 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    )
  },
  {
    title: 'Placement',
    description: '100% placement assistance in top-tier hospitals and healthcare centers.',
    icon: (
      <svg className="w-8 h-8 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    )
  }
];

const news = [
  "🌟 Admissions Open for 2026-2027 academic year.",
  "📅 Upcoming Event: Annual Sports Meet on 15th August.",
  "🏥 New Facility: Advanced Simulation Lab inaugurated.",
  "🎉 Congratulations to the graduating batch of 2025!",
  "🩺 Guest Lecture: Advanced Nursing Practices on 20th Sep."
];

const WhyChooseUs = () => {
  return (
    <section className="w-full flex flex-col lg:flex-row">
      {/* Left Half: Background Image with News Ticker */}
      <div
        className="w-full lg:w-1/2 min-h-[500px] lg:min-h-auto bg-cover bg-center relative flex items-center justify-center p-6 md:p-12 lg:p-16"
        style={{ backgroundImage: "url('/images/building.jpg')" }}
      >
        {/* Dark overlay for better readability */}
        <div className="absolute inset-0 bg-blue-950/70 backdrop-blur-[2px]"></div>

        {/* News and Events Glassmorphism Card */}
        <div className="relative z-10 w-full max-w-lg h-[400px] lg:h-[500px] bg-white/10 border border-white/20 rounded-3xl p-6 flex flex-col shadow-2xl backdrop-blur-md">
          <h3 className="text-2xl font-bold text-white mb-6 border-b border-white/20 pb-4 flex items-center gap-3">
            <svg className="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9.5a2.5 2.5 0 00-2.5-2.5H14" />
            </svg>
            News & Events
          </h3>

          <div className="flex-1 overflow-hidden relative group">
            <div className="animate-marquee-up flex flex-col gap-4 absolute top-0 left-0 w-full">
              {/* Duplicate lists for seamless scrolling */}
              {[...news, ...news].map((item, index) => (
                <div key={index} className="bg-white/10 hover:bg-pink-500/20 transition-colors duration-200 p-5 rounded-2xl border border-white/10 cursor-pointer">
                  <p className="text-gray-100 text-sm md:text-base leading-relaxed">{item}</p>
                  <span className="text-pink-400 text-xs mt-3 inline-block font-semibold uppercase tracking-wider">Read more &rarr;</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Half: Content with dark blue background */}
      <div className="w-full lg:w-1/2 bg-[#001b3a] flex flex-col justify-between">
        <div className="p-10 lg:p-16 xl:p-20">

          {/* Header Area */}
          <div className="mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-widest mb-4">
              WHY CHOOSE US
            </h2>
            <div className="w-16 h-1 bg-pink-400 mb-6"></div>
            <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-xl font-light">
              We are dedicated to shaping the future of healthcare. Our institution provides world-class education, hands-on training, and an environment that fosters personal and professional growth for every nursing student.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 gap-x-6 sm:gap-x-10 gap-y-10 sm:gap-y-12">
            {features.map((item, index) => (
              <div key={index} className="flex gap-5 items-start">
                <div className="border border-gray-600/50 p-3 shrink-0 flex items-center justify-center">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Call-to-Action Bar */}
        <div className="flex flex-col sm:flex-row w-full mt-auto">
          <button className="flex-1 bg-pink-400 hover:bg-pink-500 transition-colors py-6 px-6 font-bold text-[#001b3a] text-center tracking-wider text-sm sm:text-base">
            ADMISSIONS OPEN 2026- 2027
          </button>
          <button className="flex-1 bg-blue-900 hover:bg-blue-900 transition-colors py-6 px-6 font-bold text-white text-center tracking-wider text-sm sm:text-base">
            CALL US @ +91 44 6111 6215
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
import React from 'react';
import Image from 'next/image';

const facilities = [
  {
    title: "Central Library Resources and Services",
    description: "Established in 1984 with Civil, Mechanical, and Computer Science. It has grown to become a comprehensive resource center for all disciplines.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    )
  },
  {
    title: "BIHER- Alumni Association",
    description: "Connecting past and present students to build a strong, lifelong professional network.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    )
  },
  {
    title: "BIHER Incubation Centre (BIC)",
    description: "Fostering innovation and entrepreneurship by providing resources and mentorship to student startups.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    )
  },
  {
    title: "National Cadet Corps - NCC",
    description: "Developing character, discipline, and leadership skills through rigorous military training and community service.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    )
  },
  {
    title: "SWACHH BHARAT",
    description: "Promoting cleanliness, hygiene, and environmental sustainability across the campus and surrounding communities.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    )
  }
];

const accreditations = [
  { name: "Indian Nursing Council (INC)", logo: "/images/Indian_Nursing_Council_Logo.png" },
  { name: "State Nurses & Midwives Council", logo: "/images/tnnc_logo.png" },
  { name: "Dr. M.G.R. Medical University", logo: "/images/Tamil_Nadu_Dr._M.G.R._Medical_University_logo.png" },
  { name: "NAAC Accredited Grade A", logo: "/images/NAAC-Logo-250x250-1.webp" },
];

const FacilitiesSection = () => {
  return (
    <section className="py-24 px-6 bg-gray-50 overflow-hidden">
      <style>{`
        @keyframes verticalScroll {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        @keyframes horizontalScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: horizontalScroll 20s linear infinite;
        }
        @media (min-width: 1024px) {
          .animate-scroll {
            animation: verticalScroll 20s linear infinite;
          }
        }
        .scroll-container:hover .animate-scroll {
          animation-play-state: paused;
        }
        .mask-gradient {
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
        @media (min-width: 1024px) {
          .mask-gradient {
            mask-image: linear-gradient(to bottom, transparent, black 10%, black 90%, transparent);
            -webkit-mask-image: linear-gradient(to bottom, transparent, black 10%, black 90%, transparent);
          }
        }
      `}</style>

      <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16">

        {/* Left Half: Accreditations (Scrolling Upwards) */}
        <div className="w-full lg:w-1/3 flex flex-col z-10">
          <div className="mb-8 text-center lg:text-left">
            <span className="text-pink-500 font-bold tracking-widest uppercase text-sm border border-pink-500/30 bg-pink-500/10 px-4 py-1.5 rounded-full inline-block mb-4">
              Excellence & Trust
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-5 leading-tight">
              Approval & Accreditation
            </h2>
            <div className="w-16 h-1 bg-pink-500 mx-auto lg:mx-0"></div>
          </div>

          {/* Faded Scrolling Box */}
          <div
            className="scroll-container mask-gradient w-full h-auto lg:h-[600px] bg-gray-50 rounded-3xl border border-gray-200 shadow-lg p-6 relative overflow-hidden"
          >
            {/* The seamless scroll container (moves from 0 to -50% of its total height/width) */}
            <div className="animate-scroll flex flex-row lg:flex-col w-max lg:w-full h-full lg:h-max">

              {/* First Set */}
              <div className="flex flex-row lg:flex-col gap-6 pr-6 lg:pr-0 lg:pb-6">
                {accreditations.map((item, index) => (
                  <div
                    key={`set1-${index}`}
                    className="w-64 shrink-0 lg:w-auto bg-gray-50 border border-gray-100 p-6 rounded-2xl flex flex-col items-center justify-center text-center hover:shadow-md hover:border-pink-200 transition-all duration-300 group cursor-pointer"
                  >
                    <div className="relative w-20 h-20 md:w-24 md:h-24 mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Image src={item.logo} alt={item.name} fill className="object-contain" />
                    </div>
                    <h4 className="text-blue-900 font-bold text-xs md:text-sm leading-snug">
                      {item.name}
                    </h4>
                    <p className="text-pink-500 text-[10px] md:text-xs font-bold uppercase mt-1.5 tracking-widest">
                      Recognized
                    </p>
                  </div>
                ))}
              </div>

              {/* Second Set (Duplicate for seamless loop) */}
              <div className="flex flex-row lg:flex-col gap-6 pr-6 lg:pr-0 lg:pb-6">
                {accreditations.map((item, index) => (
                  <div
                    key={`set2-${index}`}
                    className="w-64 shrink-0 lg:w-auto bg-gray-50 border border-gray-100 p-6 rounded-2xl flex flex-col items-center justify-center text-center hover:shadow-md hover:border-pink-200 transition-all duration-300 group cursor-pointer"
                  >
                    <div className="relative w-20 h-20 md:w-24 md:h-24 mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Image src={item.logo} alt={item.name} fill className="object-contain" />
                    </div>
                    <h4 className="text-blue-900 font-bold text-xs md:text-sm leading-snug">
                      {item.name}
                    </h4>
                    <p className="text-pink-500 text-[10px] md:text-xs font-bold uppercase mt-1.5 tracking-widest">
                      Recognized
                    </p>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>

        {/* Right Half: Facilities Grid */}
        <div className="w-full lg:w-2/3">
          <div className="mb-10 text-center lg:text-left">
            <span className="text-pink-500 font-bold tracking-widest uppercase text-sm mb-4 inline-block">
              Campus Life
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-5">
              Facilities & Features
            </h2>
            <div className="w-16 h-1 bg-pink-500 mx-auto lg:mx-0 mb-6"></div>
            <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
              We provide world-class infrastructure and modern amenities to ensure a comfortable, safe, and productive learning environment for all our students.
            </p>
          </div>

          {/* 2-Column Card Grid */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            {facilities.map((facility, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-4 sm:p-6 lg:p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-gray-100 flex flex-col items-start group"
              >
                <div className="bg-blue-50 w-10 h-10 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center mb-3 sm:mb-5 shrink-0 group-hover:bg-blue-600 transition-colors duration-300">
                  <div className="text-blue-600 group-hover:text-white transition-colors duration-300 flex items-center justify-center w-full h-full p-2 sm:p-0">
                    {facility.icon}
                  </div>
                </div>
                <h3 className="text-sm sm:text-xl font-bold text-blue-600 mb-2 sm:mb-3 leading-snug">
                  {facility.title}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  {facility.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default FacilitiesSection;
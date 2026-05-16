import React from 'react';

const facultyMembers = [
  {
    name: "Dr. Sarah Jenkins",
    profession: "Dean of Nursing",
    summary: "Over 20 years of clinical and academic experience in advanced patient care and healthcare administration. Passionate about shaping future nursing leaders.",
    image: "https://i.pravatar.cc/300?img=47"
  },
  {
    name: "Prof. Michael Chen",
    profession: "Head of Clinical Training",
    summary: "Specializes in pediatric nursing and simulation-based learning for intensive care scenarios. Bringing real-world emergencies into the classroom.",
    image: "https://i.pravatar.cc/300?img=11"
  },
  {
    name: "Dr. Emily Robertson",
    profession: "Senior Lecturer, Midwifery",
    summary: "Award-winning researcher focused on maternal health and community midwifery practices. Dedicated to empowering mothers and students alike.",
    image: "https://i.pravatar.cc/300?img=5"
  },
  {
    name: "Dr. James Carter",
    profession: "Professor of Anatomy",
    summary: "Expert in human anatomy and physiology with a passion for integrating cutting-edge technology and 3D modeling into medical education.",
    image: "https://i.pravatar.cc/300?img=8"
  },
  {
    name: "Dr. Anita Patel",
    profession: "Community Health Specialist",
    summary: "Leading initiatives in rural healthcare outreach and preventative medicine. Mentoring students in public health advocacy.",
    image: "https://i.pravatar.cc/300?img=20"
  }
];

const FacultyCard = ({ faculty }: { faculty: typeof facultyMembers[0] }) => (
  <div className="w-80 bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.12)] rounded-2xl p-7 flex flex-col hover:-translate-y-2 transition-all duration-500 group cursor-pointer shrink-0">
    <div className="flex items-center gap-5 mb-6">
      <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-pink-50 group-hover:border-pink-300 transition-colors duration-300 shrink-0">
        {/* Using standard img tag to avoid next.config.js external domain errors */}
        <img
          src={faculty.image}
          alt={faculty.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div>
        <h3 className="text-xl font-bold text-blue-900 leading-tight mb-1 group-hover:text-pink-500 transition-colors duration-300">
          {faculty.name}
        </h3>
        <p className="text-pink-500 font-semibold text-sm">
          {faculty.profession}
        </p>
      </div>
    </div>

    <div className="w-full h-px bg-gray-100 mb-5 relative overflow-hidden">
      <div className="absolute top-0 left-0 h-full w-0 bg-blue-900 group-hover:w-full transition-all duration-700 ease-out"></div>
    </div>

    <p className="text-gray-500 text-sm leading-relaxed italic flex-grow">
      "{faculty.summary}"
    </p>
  </div>
);

const FacultyPreview = () => {
  return (
    <section className="py-24 px-6 bg-white overflow-hidden relative">
      <style>{`
        @keyframes horizontalScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll-horizontal {
          animation: horizontalScroll 40s linear infinite;
        }
        .animate-scroll-horizontal:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="max-w-screen-2xl mx-auto flex flex-col xl:flex-row items-center gap-12 xl:gap-20">

        {/* Left Half: Detailed Content */}
        <div className="w-full xl:w-1/3 flex flex-col items-start text-left z-10 pl-0 xl:pl-10">
          <span className="text-pink-500 font-bold tracking-widest uppercase text-sm mb-4">
            Expert Instruction
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6 leading-tight">
            Learn from the Best in Healthcare
          </h2>
          <div className="w-16 h-1 bg-pink-500 mb-8"></div>
          <p className="text-gray-600 text-lg leading-relaxed mb-10">
            Our esteemed faculty members are more than just educators—they are active clinical practitioners, acclaimed researchers, and thought leaders in the nursing profession. They bring decades of real-world experience directly into the classroom to mentor and shape the next generation of healthcare excellence.
          </p>
          <button className="bg-blue-900 hover:bg-pink-500 transition-colors duration-300 text-white font-bold py-4 px-10 uppercase tracking-widest text-sm shadow-xl">
            View All Faculty
          </button>
        </div>

        {/* Right Half: Fading & Scrolling Profiles */}
        <div className="w-full xl:w-2/3 relative py-10">
          {/* Fading Edges using Mask Image (faded to clear scrolling) */}
          <div
            className="w-full overflow-hidden"
            style={{
              maskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
              WebkitMaskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)"
            }}
          >
            {/* The Scrolling Container */}
            <div className="flex animate-scroll-horizontal w-max">

              {/* First Set of Cards */}
              <div className="flex gap-8 pr-8">
                {facultyMembers.map((faculty, index) => (
                  <FacultyCard key={`set1-${index}`} faculty={faculty} />
                ))}
              </div>

              {/* Second Set of Cards (Identical, for seamless looping) */}
              <div className="flex gap-8 pr-8">
                {facultyMembers.map((faculty, index) => (
                  <FacultyCard key={`set2-${index}`} faculty={faculty} />
                ))}
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default FacultyPreview;
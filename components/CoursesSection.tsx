import React from 'react';

const courses = [
  {
    title: "B.Sc. NURSING",
    description: "A comprehensive 4-year undergraduate program designed to prepare students for a rewarding career in healthcare and clinical nursing.",
    outcomes: [
      "Mastery of clinical nursing practices",
      "Advanced patient care & management",
      "Preparation for global healthcare roles"
    ]
  },
  {
    title: "M.Sc. NURSING",
    description: "A 2-year postgraduate program offering specializations in various nursing disciplines for leadership and advanced practice.",
    outcomes: [
      "Specialized clinical expertise",
      "Nursing research and administration",
      "Leadership in healthcare settings"
    ]
  }
];

const CheckmarkIcon = () => (
  <svg
    className="w-5 h-5 text-pink-500 shrink-0 mt-0.5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={3}
      d="M5 13l4 4L19 7"
    />
  </svg>
);

const CoursesSection = () => {
  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-16">
          <h3 className="text-pink-600 font-bold tracking-widest uppercase text-sm mb-3">
            COURSES WE OFFER
          </h3>
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900">
            Explore Our Academic Programs
          </h2>
          <div className="w-20 h-1 bg-pink-500 mx-auto mt-6"></div>
        </div>

        {/* Courses Flex Container */}
        <div className="flex flex-wrap justify-center gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className="flex-1 min-w-[300px] max-w-[420px] flex flex-col bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-100"
            >
              {/* Card Header (Navy Blue) */}
              <div className="bg-blue-900 py-8 px-6 text-center">
                <h3 className="text-2xl font-bold text-white tracking-wider">
                  {course.title}
                </h3>
              </div>

              {/* Card Body */}
              <div className="p-8 flex flex-col flex-grow">
                <p className="text-gray-600 mb-8 leading-relaxed text-center">
                  {course.description}
                </p>

                <h4 className="text-blue-900 font-bold text-sm tracking-wider uppercase mb-5 border-b border-gray-200 pb-2">
                  Learning Outcomes
                </h4>

                <ul className="space-y-4 mb-8">
                  {course.outcomes.map((outcome, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckmarkIcon />
                      <span className="text-gray-700 text-sm md:text-base leading-snug">
                        {outcome}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Card Footer / CTA Button */}
                <button className="mt-auto block w-full bg-pink-500 hover:bg-pink-600 transition-colors text-white font-bold py-4 text-center uppercase tracking-widest text-sm">
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CoursesSection;
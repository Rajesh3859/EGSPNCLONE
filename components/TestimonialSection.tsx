import React from 'react';
import Link from 'next/link';

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "B.Sc. Nursing, Class of 2024",
    text: "The clinical exposure I received here was unparalleled. The faculty guided me through complex procedures with patience, building my confidence before I even stepped into a real hospital ward. I felt incredibly prepared for my career.",
    avatar: "S"
  },
  {
    name: "Michael Chen",
    role: "M.Sc. Nursing",
    text: "This college provided excellent clinical training and placement support. I was able to secure a position at a top-tier healthcare facility right after graduation. The state-of-the-art simulation labs made a huge difference.",
    avatar: "M"
  },
  {
    name: "Priya Sharma",
    role: "Alumni",
    text: "A truly transformative experience. The emphasis on compassionate care and evidence-based practice has shaped me into the professional I am today.",
    avatar: "P"
  },
  {
    name: "Emily Rodriguez",
    role: "B.Sc. Nursing Student",
    text: "The supportive community and dedicated mentorship from the professors are exceptional. They don't just teach you how to be a nurse; they teach you how to be a leader in healthcare. The outreach programs also gave me a broader perspective on public health.",
    avatar: "E"
  },
  {
    name: "David Kim",
    role: "M.Sc. Student",
    text: "Rigorous curriculum, excellent facilities, and a culture of continuous learning. I couldn't have asked for a better place to pursue my postgraduate studies.",
    avatar: "D"
  },
  {
    name: "Aisha Patel",
    role: "Recent Graduate",
    text: "From day one, I felt welcomed and supported. The simulation labs provided a safe space to make mistakes and learn from them without risking patient safety. Highly recommended for anyone serious about nursing.",
    avatar: "A"
  }
];

const TestimonialSection = () => {
  return (
    <section className="py-24 px-6 bg-gray-50">
      <style>{`
        @keyframes entryFade {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-entry-fade {
          opacity: 0;
          animation: entryFade 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16">
        
        {/* Left Side: Testimonials */}
        <div className="w-full lg:w-2/3">
          {/* Header */}
          <div className="text-center lg:text-left mb-12 z-10 relative">
            <span className="text-pink-500 font-bold tracking-widest uppercase text-sm mb-4 inline-block">
              Student Voices
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6 leading-tight">
              Hear From Our Graduates
            </h2>
            <div className="w-16 h-1 bg-pink-500 mx-auto lg:mx-0 mb-6"></div>
            <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Discover how our rigorous training and supportive community have empowered our students to achieve excellence in healthcare.
            </p>
          </div>

          {/* Masonry Grid */}
          <div className="columns-1 md:columns-2 gap-6 space-y-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="animate-entry-fade break-inside-avoid bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.12)] rounded-2xl p-8 flex flex-col hover:-translate-y-2 hover:border-pink-300 transition-all duration-500 group cursor-pointer"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Quote Icon */}
              <div className="text-pink-200 mb-6 group-hover:text-pink-400 transition-colors duration-500">
                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              {/* Text */}
              <p className="text-gray-600 leading-relaxed italic mb-8 flex-grow">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-900 font-bold text-lg group-hover:bg-pink-50 group-hover:text-pink-500 transition-colors duration-300">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-blue-900 group-hover:text-pink-500 transition-colors duration-300">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm font-semibold text-pink-500">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
          </div>
        </div>

        {/* Right Side: Admission Form CTA */}
        <div className="w-full lg:w-1/3 flex flex-col lg:pt-8">
          <div className="bg-white rounded-3xl p-8 shadow-xl shadow-blue-900/5 border border-blue-50 hover:shadow-2xl hover:shadow-blue-900/10 hover:-translate-y-2 transition-all duration-500 relative overflow-hidden group z-10 sticky top-32">
             {/* Decorative background */}
             <div className="absolute top-0 right-0 w-40 h-40 bg-pink-50 rounded-bl-full -z-10 group-hover:scale-125 transition-transform duration-700"></div>
             <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-50 rounded-tr-full -z-10 group-hover:scale-125 transition-transform duration-700"></div>
             
             <div className="mb-8">
               <span className="text-pink-500 font-bold tracking-widest uppercase text-xs border border-pink-500/30 bg-pink-500/10 px-3 py-1 rounded-full inline-block mb-4">
                 Admissions 2026
               </span>
               <h3 className="text-2xl font-bold text-blue-900 mb-2 leading-snug">Secure Your Future in Nursing</h3>
               <p className="text-gray-500 text-sm leading-relaxed">Fill out the quick enquiry form below and our admission counselor will contact you shortly.</p>
             </div>
             
             <form className="flex flex-col gap-5">
                <div className="group/input">
                  <input type="text" placeholder="Full Name" className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all bg-gray-50/50 hover:bg-white" />
                </div>
                <div className="group/input">
                  <input type="email" placeholder="Email Address" className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all bg-gray-50/50 hover:bg-white" />
                </div>
                <div className="group/input">
                  <input type="tel" placeholder="Phone Number" className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all bg-gray-50/50 hover:bg-white" />
                </div>
                <div className="group/input relative">
                  <select className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-gray-600 bg-gray-50/50 hover:bg-white appearance-none cursor-pointer">
                    <option value="">Select Program</option>
                    <option value="bsc">B.Sc. Nursing (4 Years)</option>
                    <option value="msc">M.Sc. Nursing (2 Years)</option>
                    <option value="post-bsc">Post Basic B.Sc. Nursing</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                
                {/* Link to admission page mimicking a submit button */}
                <Link href="/admission" className="w-full mt-2 bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 px-6 rounded-xl text-center transition-all duration-300 hover:shadow-[0_10px_20px_rgba(29,78,216,0.3)] flex items-center justify-center gap-2 group/btn">
                   Apply Now
                   <svg className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                   </svg>
                </Link>
             </form>

             <p className="text-center text-xs text-gray-400 mt-6">
               By applying, you agree to our terms and policies.
             </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TestimonialSection;
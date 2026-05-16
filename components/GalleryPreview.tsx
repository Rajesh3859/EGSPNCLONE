import React from 'react';

const galleryImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop",
    alt: "Clinical Practice",
    className: "md:col-span-2 md:row-span-2" // Large square
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?q=80&w=2072&auto=format&fit=crop",
    alt: "Hospital Hallway",
    className: "md:col-span-1 md:row-span-1" // Small square
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1551076805-e1869043e560?q=80&w=2070&auto=format&fit=crop",
    alt: "Simulation Lab",
    className: "md:col-span-1 md:row-span-2" // Tall portrait
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2070&auto=format&fit=crop",
    alt: "Medical Technology",
    className: "md:col-span-1 md:row-span-1" // Small square
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1527613426406-081014cc61cc?q=80&w=2070&auto=format&fit=crop",
    alt: "Campus Library",
    className: "md:col-span-2 md:row-span-1" // Wide landscape
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?q=80&w=2091&auto=format&fit=crop",
    alt: "University Campus",
    className: "md:col-span-2 md:row-span-1" // Wide landscape
  }
];

const GalleryPreview = () => {
  return (
    <section className="py-24 px-6 bg-[#001b3a] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-4 inline-block">
            Life at EGS Pillay
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Campus Gallery
          </h2>
          <div className="w-16 h-1 bg-orange-500 mx-auto"></div>
        </div>

        {/* The Grid Container - group is used to detect hover over the ENTIRE gallery */}
        <div className="grid grid-cols-2 md:grid-cols-4 md:grid-rows-3 gap-3 sm:gap-5 md:h-[800px] group">
          
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className={`
                relative overflow-hidden rounded-3xl cursor-pointer
                border border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.2)]
                
                /* Layout class from data */
                ${image.className} h-64 md:h-auto
                
                /* The magic interaction: when the GROUP is hovered, THIS element shrinks and fades... */
                group-hover:scale-[0.98] group-hover:opacity-40
                
                /* ...UNLESS this specific element is the one being hovered, then it pops out and brightens! */
                hover:!scale-105 hover:!opacity-100 hover:z-20
                
                transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]
              `}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />
              
              {/* Premium Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#001b3a]/80 via-[#001b3a]/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Optional: Add a subtle inner border for a very premium feel */}
              <div className="absolute inset-0 border border-white/20 rounded-3xl pointer-events-none"></div>
            </div>
          ))}

        </div>

        {/* View More Button */}
        <div className="mt-16 text-center">
           <button className="bg-transparent border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-[#001b3a] transition-colors duration-300 font-bold py-4 px-10 uppercase tracking-widest text-sm">
             View Full Gallery
           </button>
        </div>

      </div>
    </section>
  );
};

export default GalleryPreview;
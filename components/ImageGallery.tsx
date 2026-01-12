
import React from 'react';

const GALLERY_IMAGES_ROW_1 = [
  '/img1.jpg',
  '/img2.jpg',
  '/img3.jpg',
  '/img4.jpg',
  '/img5.jpg',
  '/img6.jpg'
];

const GALLERY_IMAGES_ROW_2 = [
  '/img7.jpg',
  '/img8.jpg',
  '/img9.jpg',
  '/img10.jpg',
  '/img11.jpg',
  '/img12.jpg'
];

const ImageGallery: React.FC = () => {
  return (
    <section className="py-12 md:py-16 bg-brand-black overflow-hidden relative">
      {/* Visual background separation */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>

      <div className="flex flex-col gap-6 md:gap-8">
        {/* Row 1 - Moving Right to Left */}
        <div className="relative flex overflow-hidden w-full">
          <div 
            className="flex gap-4 md:gap-6 w-max animate-marquee pr-4 md:pr-6"
            style={{ animationDuration: '40s', animationDelay: '-15s' }}
          >
            {[...GALLERY_IMAGES_ROW_1, ...GALLERY_IMAGES_ROW_1].map((src, i) => (
              <div 
                key={i} 
                className="flex-none w-48 h-32 md:w-80 md:h-52 rounded-2xl md:rounded-[2rem] overflow-hidden group border border-white/5 transition-transform duration-700 hover:scale-[1.05] hover:z-10"
              >
                <img 
                  src={src} 
                  alt="" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 - Moving Left to Right */}
        <div className="relative flex overflow-hidden w-full">
          <div 
            className="flex gap-4 md:gap-6 w-max animate-marquee-reverse pr-4 md:pr-6"
            style={{ animationDuration: '40s', animationDelay: '-20s' }}
          >
            {[...GALLERY_IMAGES_ROW_2, ...GALLERY_IMAGES_ROW_2].map((src, i) => (
              <div 
                key={i} 
                className="flex-none w-48 h-32 md:w-80 md:h-52 rounded-2xl md:rounded-[2rem] overflow-hidden group border border-white/5 transition-transform duration-700 hover:scale-[1.05] hover:z-10"
              >
                <img 
                  src={src} 
                  alt="" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageGallery;

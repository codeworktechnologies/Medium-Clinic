import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    image:
      'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1920&auto=format&fit=crop',
    title: 'Make your Dental Experience a Lot Brighter',
    desc: 'With best facilities and better equipments, you are in safe hands',
  },
  {
    image:
      'https://images.unsplash.com/photo-1598257006458-087169a1f08d?q=80&w=1920&auto=format&fit=crop',
    title: 'We Care About Your Smile',
    desc: 'Advanced care with comfort and precision',
  },
  {
    image:
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1920&auto=format&fit=crop',
    title: 'Modern Dentistry Solutions',
    desc: 'Experience next-level dental treatments',
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  // ✅ Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="relative min-h-162.5 w-full flex items-center overflow-hidden mb-20">
      
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-linear-to-r from-white/95 via-white/60 to-transparent"></div>
          </div>
        </div>
      ))}

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 lg:px-16 w-full">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl text-gray-800 font-light leading-tight mb-6">
            {slides[current].title.split('Dental')[0]}
            <span className="font-bold text-primary">Dental</span>
            {slides[current].title.split('Dental')[1]}
          </h1>

          <p className="text-lg md:text-xl text-gray-500 mb-10 font-light">
            {slides[current].desc}
          </p>

          <div className="flex flex-col sm:flex-row gap-5">
            <button className="px-8 py-4 border border-gray-800 text-gray-800 font-semibold hover:bg-gray-800 hover:text-white transition uppercase text-sm">
              Consult a Dentist
            </button>

            <button className="px-8 py-4 border border-primary text-primary font-semibold hover:bg-primary hover:text-white transition uppercase text-sm">
              Make an Appointment
            </button>
          </div>
        </div>
      </div>

      {/* Controls */}
      <button
        onClick={prevSlide}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-30 bg-white p-5 shadow-md text-gray-600 hover:text-primary"
      >
        <ChevronLeft />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-30 bg-white p-5 shadow-md text-gray-600 hover:text-primary"
      >
        <ChevronRight />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-30">
        {slides.map((_, i) => (
          <div
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full cursor-pointer ${
              i === current ? 'bg-primary' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
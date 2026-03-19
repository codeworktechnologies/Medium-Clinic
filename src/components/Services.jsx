const Services = () => {
  const services = [
    {
      title: 'Oral & Maxillofacial Surgery',
      desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna',
      icon: '🦷',
    },
    {
      title: 'Prosthodontics Dental Implants',
      desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna',
      icon: '🛠️',
    },
    {
      title: 'Orthodontics and The Braces',
      desc: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna',
      icon: '😁',
    },
  ];

  return (
    <section id="about" className="py-24 bg-gray-100 relative">
      {/* Background Tooth */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10 text-[300px]">
        🦷
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        {/* Heading */}
        <h2 className="text-5xl font-light text-gray-700">
          Our Umbrella of{' '}
          <span className="text-primary font-semibold">
            Dental Treatments
          </span>
        </h2>

        <p className="mt-4 text-gray-400 text-lg">
          Smile...it raises your face value!
        </p>

        {/* Cards */}
        <div className="mt-20 grid md:grid-cols-3 gap-10">
          {services.map((item, i) => (
            <div
              key={i}
              className="relative bg-white border border-gray-200 pt-16 pb-10 px-8 text-center hover:shadow-lg transition duration-300"
            >
              {/* Icon Circle */}
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full bg-primary flex items-center justify-center text-3xl text-white shadow-md">
                {item.icon}
              </div>

              <h3 className="text-xl font-medium text-gray-700 mt-6">
                {item.title}
              </h3>

              <p className="mt-6 text-gray-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
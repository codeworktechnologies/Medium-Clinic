const Doctor = () => {
  return (
    <section id="doctor" className="py-24 bg-gray-100 relative">
      
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-light text-gray-700">
            Our Distinguished{' '}
            <span className="text-primary font-semibold">
              Dental Specialist
            </span>
          </h2>
          <p className="mt-4 text-gray-400 text-lg">
            A smile is a curve that sets everything straight!
          </p>
        </div>

        {/* Blog Layout */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* Image */}
          <div className="w-full">
            <img
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=800&auto=format&fit=crop"
              alt="Doctor"
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <h3 className="text-3xl font-semibold text-gray-800 mb-2">
              Dr. Anagha Menen
            </h3>
            <p className="text-gray-500 mb-6">
              M.D, Ph.D — Cosmetic Surgery Specialist
            </p>

            <p className="text-gray-600 leading-relaxed mb-6">
              With over a decade of experience in cosmetic and restorative dental
              procedures, Dr. Anagha Menen has helped hundreds of patients achieve
              confident, radiant smiles. Her approach blends advanced technology
              with a deep understanding of patient comfort and care.
            </p>

            <p className="text-gray-600 leading-relaxed mb-6">
              She specializes in smile makeovers, dental implants, and facial
              aesthetics, ensuring every treatment is tailored to individual
              needs. Her commitment to excellence and patient-first philosophy
              makes her one of the most trusted names in modern dentistry.
            </p>

            <button className="mt-4 px-8 py-3 border border-primary text-primary font-semibold hover:bg-primary hover:text-white transition duration-300 uppercase tracking-wide text-sm">
              Read More
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Doctor;
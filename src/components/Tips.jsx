import { Award, User, Users } from 'lucide-react';

const Tips = () => {
  const items = [
    {
      icon: <Award className="w-6 h-6" />,
      title: 'Dental hygiene never forget!',
      desc: 'Duas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia',
    },
    {
      icon: <User className="w-6 h-6" />,
      title: "Don’t rush when you brush!",
      desc: 'Duas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Visit your dentist once in 6 months',
      desc: 'Duas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia',
    },
  ];

  return (
    <section className="relative w-full min-h-175 flex items-center overflow-hidden bg-gray-100">
      
      {/* Right Image */}
      <div className="absolute right-0 top-0 h-full w-1/2">
        <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1920&auto=format&fit=crop')] bg-cover bg-center"></div>

        {/* Fade into left */}
        <div className="absolute inset-0 bg-linear-to-l from-transparent via-white/70 to-white"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-16 w-full flex">
        
        {/* Left Content */}
        <div className="max-w-xl">
          <h2 className="text-4xl md:text-5xl font-light text-gray-800 mb-12">
            Relax...your Dentist Knows Best
          </h2>

          <div className="space-y-10">
            {items.map((item, i) => (
              <div key={i} className="flex items-start gap-6">
                
                {/* Icon */}
                <div className="w-16 h-16 rounded-full border border-gray-400 flex items-center justify-center text-gray-600 shrink-0">
                  {item.icon}
                </div>

                {/* Text */}
                <div>
                  <h3 className="text-xl text-gray-800 font-medium mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Tips;
// Footer.jsx
import { Stethoscope } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 grid md:grid-cols-3 gap-12">
        
        {/* Left */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Stethoscope className="w-10 h-10 text-primary" />
            <span className="text-3xl font-bold text-gray-800">Dental</span>
          </div>

          <p className="text-gray-500 leading-relaxed mb-8">
            Regular dental checkups help in detection of early warning signs of certain health related issues. Visit your dentists regularly and stay healthy.
          </p>

          <p className="text-gray-700 text-xl">
            Trusted by <span className="font-bold text-2xl">15,000</span> People
          </p>
        </div>

        {/* Middle */}
        <div className="grid grid-cols-2 gap-10">
          <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-6">
              Useful <span className="text-primary">Links</span>
            </h3>
            <ul className="space-y-3 text-gray-500">
              <li>• Home</li>
              <li>• About</li>
              <li>• Services</li>
              <li>• Health Info</li>
              <li>• Appointments</li>
            </ul>
          </div>

          <div className="mt-10 md:mt-0">
            <ul className="space-y-3 text-gray-500 mt-10">
              <li>• Dental Care</li>
              <li>• Cleaning Facilities</li>
              <li>• Whitening Care</li>
              <li>• Dental Implants</li>
            </ul>
          </div>
        </div>

        {/* Right */}
        <div>
          <h3 className="text-xl font-semibold text-gray-700 mb-6">
            Contact <span className="text-primary">Address</span>
          </h3>

          <p className="text-gray-500 mb-6">
            64C East Crest, Melane Plaza,<br />
            DanyBoyle, TT 33546
          </p>

          <p className="text-gray-700 font-medium">
            Call <span className="text-primary">Us</span>
          </p>
          <p className="text-gray-500 mb-8">335-565-2900</p>

          {/* Social */}
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">f</div>
            <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">t</div>
            <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">g+</div>
          </div>
        </div>
      </div>

      <div className="mt-16 border-t border-blue-200 w-[90%] mx-auto"></div>
    </footer>
  );
};

export default Footer;
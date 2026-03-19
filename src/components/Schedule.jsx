// Schedule.jsx
const Schedule = () => {
  const hours = [
    { day: 'Monday', time: '10:00 am – 4:00 pm' },
    { day: 'Tuesday', time: '09:00 am – 3:00 pm' },
    { day: 'Wednesday', time: '11:00 am – 5:00 pm' },
    { day: 'Thursday', time: '09:00 am – 3:00 pm' },
    { day: 'Friday', time: '12:00 am – 6:00 pm' },
    { day: 'Saturday', time: '10:00 am – 2:00 pm' },
    { day: 'Sunday', time: '10:00 am – 2:00 pm' },
  ];

  return (
    <section id="schedule" className="w-full grid md:grid-cols-2">
      
      {/* Left - Working Hours */}
      <div className="bg-gray-100 py-20 px-8 md:px-16">
        <h2 className="text-4xl font-light text-gray-700 mb-12">
          Working <span className="text-primary font-semibold">Hours</span>
        </h2>

        <div className="space-y-6">
          {hours.map((item, i) => (
            <div
              key={i}
              className="flex justify-between border-b border-gray-300 pb-4 text-gray-600"
            >
              <span className="font-semibold">{item.day} :</span>
              <span>{item.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right - Appointment */}
      <div className="bg-[#8ec6d3] py-20 px-8 md:px-16">
        <h2 className="text-4xl font-light text-gray-800 mb-12">
          Book an <span className="text-primary font-semibold">Appointment</span>
        </h2>

        <div className="space-y-10">
          <input
            type="text"
            placeholder="Name"
            className="w-full bg-transparent border-b border-gray-700 outline-none py-2 placeholder-gray-700"
          />
          <input
            type="text"
            placeholder="Phone"
            className="w-full bg-transparent border-b border-gray-700 outline-none py-2 placeholder-gray-700"
          />
          <select className="w-full bg-transparent border-b border-gray-700 outline-none py-2 text-gray-700">
            <option>Type of Service</option>
          </select>
          <input
            type="date"
            className="w-full bg-transparent border-b border-gray-700 outline-none py-2 text-gray-700"
          />
        </div>

        <button className="mt-12 px-10 py-4 border border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white transition">
          Book an Appointment
        </button>
      </div>
    </section>
  );
};

export default Schedule;
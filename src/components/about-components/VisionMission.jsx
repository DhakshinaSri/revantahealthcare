export default function VisionMission() {
  return (
    <section className="w-full px-6 md:px-20 lg:px-32 pt-15 pb-10">
      <div className="flex flex-col md:flex-row gap-12">

        {/* Mission */}
        <div className="flex-1">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight pb-6">
            Our
            <span className="text-[#007682]"> Mission</span>
          </h2>

          <p className="text-gray-600 text-base md:text-lg text-justify">
            To support healthcare providers by delivering reliable, accurate, and 
            efficient revenue cycle management services that enhance financial 
            stability and operational clarity
          </p>
        </div>

        {/* Vision */}
        <div className="flex-1">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight pb-6">
            Our
            <span className="text-[#007682]"> Vision</span>
          </h2>

          <p className="text-gray-600 text-base md:text-lg text-justify">
            To be recognized as a trusted international partner in healthcare 
            revenue cycle management, known for consistent delivery, ethical 
            practices, and long-term client relationships.
          </p>
        </div>
      </div>
    </section>
  );
}
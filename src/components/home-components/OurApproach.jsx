export default function OurApproach() {
  return (
    <section className="w-full bg-[#CEDD8820] py-16 px-4 sm:px-8 lg:px-16 flex justify-center border-b-6 border-[#007682]">
      
      <div className="max-w-6xl w-full">
        
        {/* HEADING */}
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-black tracking-wide mb-10">
          OUR APPROACH
        </h2>

        {/* CONTENT */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-16">
          
          {/* LEFT PARAGRAPH */}
          <p className="text-gray-800 text-base sm:text-lg leading-relaxed">
            Our approach is simple—{" "}
            <span className="font-semibold">
              we take ownership of your revenue cycle so you can focus on delivering quality patient care.
            </span>{" "}
            Every claim processed, every account reviewed, and every report generated reflects our commitment to accuracy,
            transparency, and measurable outcomes.
          </p>

          {/* RIGHT PARAGRAPH */}
          <p className="text-gray-800 text-base sm:text-lg leading-relaxed">
            We work as an extension of your team, bringing together domain expertise, process discipline, and reliable
            execution to ensure your revenue cycle operates efficiently from start to finish.
          </p>

        </div>

      </div>
    </section>
  );
}
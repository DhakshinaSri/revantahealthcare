import HeadquartersImg from "@/assets/headquarters.png";

export default function MainSection2() {
  return (
    <section className="w-full bg-white py-8 px-4 sm:px-8 lg:px-16 flex justify-center">
      
      <div className="max-w-6xl w-full grid md:grid-cols-2 items-center gap-2 md:gap-4">
        
        {/* LEFT TEXT */}
        <div className="text-center md:text-left">
          <p className="text-gray-800 text-sm sm:text-lg leading-relaxed max-w-none md:pr-4">
            Based in Dubai, we bring a global perspective to healthcare administration, 
            supported by highly skilled offshore teams in India. This structure allows 
            us to deliver consistent quality, faster turnaround times, and cost-effective 
            solutions without compromising on standards.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center md:justify-start">
          <img
            src={HeadquartersImg}
            alt="City Illustration"
            className="w-full max-w-[240px] sm:max-w-[280px] object-contain opacity-25"
          />
        </div>

      </div>
    </section>
  );
}
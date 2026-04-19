import HeadquartersImg from "@/assets/headquarters.png";

export default function Headquarters() {
  return (
    <section className="w-full bg-white py-8 px-4 sm:px-8 lg:px-16 flex justify-center">
      
      <div className="max-w-6xl w-full grid md:grid-cols-2 items-center gap-2 md:gap-4">
        
        {/* LEFT TEXT */}
        <div className="text-center md:text-left">
          <p className="text-gray-800 text-sm sm:text-lg leading-relaxed max-w-none md:pr-4">
            Headquartered in Dubai, with operational delivery centers in India, we support
            hospitals, physician groups, and healthcare organizations in strengthening
            their revenue performance while maintaining the highest standards of
            compliance and data integrity.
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
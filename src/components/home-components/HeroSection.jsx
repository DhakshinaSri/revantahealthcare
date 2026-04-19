import HomeHeroImg from "@/assets/HomeHeroImg.png";
import Button from "@/components/common-components/Button";

export default function HeroSection() {
  return (
    <section className="w-full bg-white py-10 sm:py-14 px-4 sm:px-8 lg:px-16 flex justify-center">
      
      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-between gap-6 md:gap-10">
        
        {/* LEFT CONTENT */}
        <div className="flex-1 relative text-center md:text-left">
          
          {/* GRID BACKGROUND */}
          <div
            className="absolute inset-0 pointer-events-none opacity-60
              [background-image:linear-gradient(#00000020_1.5px,transparent_1px),linear-gradient(90deg,#00000020_1px,transparent_1px)]
              [background-size:40px_40px]
              [mask-image:radial-gradient(circle_at_center,black_50%,transparent_90%)]
              [mask-repeat:no-repeat]"
          ></div>

          {/* CONTENT */}
          <div className="relative z-10">
            
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              Precision-Driven <br />
              Revenue Cycle Management <br />
              for Modern Healthcare
            </h2>

            <p className="mt-4 text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed max-w-md mx-auto md:mx-0">
              Revanta Healthcare is a healthcare revenue cycle management company built on precision, accountability,
              and a deep understanding of the financial challenges faced by modern healthcare providers.
            </p>

            {/* underline */}
            <div className="mt-5 w-24 h-[3px] bg-[#604185] mx-auto md:mx-0"></div>

            {/* BUTTON */}
            <div className="mt-6 flex justify-center md:justify-start">
              <Button
                text="Get Started"
                to="/about"
                variant="gotobutton"
              />
            </div>

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex-1 flex justify-center mt-6 md:mt-0">
          <img
            src={HomeHeroImg}
            alt="Home Hero"
            className="w-full max-w-[260px] sm:max-w-sm md:max-w-md object-contain"
          />
        </div>

      </div>
    </section>
  );
}
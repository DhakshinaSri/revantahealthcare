import { useNavigate } from "react-router-dom";

export default function AboutSection() {
    const navigate = useNavigate();
  return (
    <section className="w-full bg-white py-14 px-4 sm:px-8 lg:px-16 flex justify-center">
      
      {/* CARD */}
      <div className="w-full max-w-5xl bg-[#0f7c82] text-white rounded-[40px] px-6 sm:px-10 md:px-16 py-10 sm:py-12 text-center">
        
        {/* HEADING */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide">
          ABOUT US
        </h2>

        {/* DESCRIPTION */}
        <p className="mt-4 sm:mt-6 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
          Revanta Healthcare was established with a clear purpose: to provide dependable and scalable
          revenue cycle management services that align with the operational realities of healthcare providers.{" "}
          
          <span
  onClick={() => navigate("/about")}
  className="font-semibold cursor-pointer hover:underline"
>
  Read more...
</span>
        </p>

      </div>

    </section>
  );
}
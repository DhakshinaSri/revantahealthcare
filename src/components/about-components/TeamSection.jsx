import teamImg from "@/assets/team-group.png";

export default function TeamSection() {
  return (
    <section className="w-full px-6 md:px-20 lg:px-32 pt-15 pb-10 bg-[#007682]">
      
      {/* TITLE + IMAGE */}
      <div className="flex items-center gap-6 mb-10">
        
        <h2 className="text-3xl sm:text-7xl font-regular text-white">
          Our Team
        </h2>

        <img
          src={teamImg}
          alt="Team"
          className="h-6 sm:h-12 object-contain"
        />
      </div>

      {/* TWO COLUMN DESCRIPTION */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl">
        
        {/* LEFT */}
        <p className="text-white text-lg leading-relaxed text-justify">
          Our team includes experienced professionals across medical coding, 
          billing operations, accounts receivable management, and compliance. 
          Each member is trained to work within defined protocols, ensuring 
          that every process is handled with diligence and attention to detail.
        </p>

        {/* RIGHT */}
        <p className="text-white text-lg leading-relaxed text-justify">
          We understand that revenue cycle management is not just about processing 
          transactions—it is about safeguarding financial health. That is why we 
          emphasize accuracy, accountability, and continuous improvement in everything we do.
        </p>

      </div>

    </section>
  );
}
export default function QualityPolicy() {
  return (
    <section className="w-full px-6 md:px-20 lg:px-32 pt-15 pb-10 bg-gray-50">
      
      {/* TOP CONTENT */}
      <div className="max-w-4xl mb-8">
        
        {/* Badge */}
        <span className="inline-block bg-[#007682] text-white text-xs sm:text-sm px-4 py-2 rounded-lg mb-6">
          Quality Policy
        </span>

        {/* Heading */}
        <h2 className="text-3xl sm:text-2xl md:text-3xl lg:text-3xl font-semibold text-gray-800 leading-snug">
          Quality at Revanta Healthcare is not treated as a separate function - it 
          is integrated into every stage of our operations.
        </h2>

      </div>

      {/* 🔥 FULL WIDTH DESCRIPTION */}
      <div className="w-full">
        <p className="text-gray-600 text-lg leading-relaxed">
          We are committed to maintaining high standards of accuracy and consistency 
          through structured workflows, regular audits, and continuous monitoring. 
          Our processes are designed to minimize errors, reduce rework, and ensure 
          that every deliverable meets defined quality benchmarks. <br /> <br />
          We follow established compliance guidelines and maintain strict confidentiality 
          of patient and client data. Regular training programs and internal reviews help 
          our teams stay aligned with evolving industry requirements.

        </p>
      </div>

    </section>
  );
}
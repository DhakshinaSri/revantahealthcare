import {
  FaUserTie,
  FaLayerGroup,
  FaCogs,
  FaShieldAlt,
  FaHeartbeat
} from "react-icons/fa";

export default function WhyChooseSection() {

  const strengths = [
  {
    icon: <FaUserTie />,
    title: "A structured delivery model combining leadership oversight with efficient execution",
  },
  {
    icon: <FaLayerGroup />,
    title: "A team of experienced professionals with strong domain expertise in healthcare RCM",
  },
  {
    icon: <FaCogs />,
    title: "Well-defined processes focused on accuracy, consistency, and accountability",
  },
  {
    icon: <FaShieldAlt />,
    title: "Transparent communication supported by regular reporting and performance tracking",
  },
  {
    icon: <FaHeartbeat />,
    title: "A long-term partnership approach built on reliability, stability, and trust",
  }
];

  return (
    <section className="py-20 px-6 lg:px-20 bg-[#CEDD8895]">
      <div className="grid lg:grid-cols-[1fr_1.3fr] gap-16 items-start">
        <div className="max-w-lg">
          <h2 className="text-5xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            Why {" "}
            <span className="text-[#007682]">
              Revanta Healthcare
            </span>
          </h2>

          {/* Orange underline */}
          <div className="w-20 h-1 bg-[#CEDD88] rounded mt-4 mb-6"></div>
          <p className="text-gray-600 leading-relaxed text-lg">
            Choosing the right RCM partner requires trust and clarity. 
            Revanta Healthcare is built on both.
          </p>
        </div>

        {/* RIGHT SIDE CARDS */}
        <div className="flex flex-col gap-5 max-w-xl mx-auto lg:mx-0">
          {strengths.map((item, index) => (
            <div
              key={index}
              className="bg-white px-6 py-5 rounded-xl shadow-lg hover:shadow-xl transition flex items-center gap-4"
            >
              <div className="text-2xl text-[#007682]">
                {item.icon}
              </div>
              <h3 className="font-semibold text-gray-800 leading-snug">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Statement */}
      <div className="mt-16 max-w-3xl mx-auto text-center">
        <p className="text-gray-700 font-medium text-xl lg:text-2xl leading-relaxed">
          We do not believe in one-size-fits-all solutions. Our services are adapted to meet 
          the specific requirements of each client, ensuring practical and sustainable outcomes.
        </p>
        <div className="w-24 h-1 bg-[#CEDD88] rounded mt-6 mx-auto"></div>
      </div>
    </section>
  );
}
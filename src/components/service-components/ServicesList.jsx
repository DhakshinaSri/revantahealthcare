import { useState } from "react";
import { services } from "@/data/ServicesData";
import { ArrowRightIcon } from "@/components/common-components/icons";

export default function ServicesSection() {

  const [activeService, setActiveService] = useState(0);
  const [openIndex, setOpenIndex] = useState(null);

  const service = services[activeService];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 px-6 lg:px-20">

      {/* ================= MOBILE ACCORDION ================= */}
      <div className="lg:hidden space-y-6">

        {services.map((serviceItem, index) => {

          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              className="border rounded-xl overflow-hidden shadow-sm"
            >

              <button
                onClick={() => toggleAccordion(index)}
                className="w-full flex justify-between items-center px-6 py-5 text-left font-semibold text-lg"
              >
                {serviceItem.title}

                <span
                  className={`transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </button>

              {isOpen && (
                <div className="px-6 pb-6 space-y-4">

                  {serviceItem.description.map((para, i) => (
                    <p key={i} className="text-gray-600 leading-relaxed">
                      {para}
                    </p>
                  ))}

                </div>
              )}

            </div>
          );
        })}

      </div>


      {/* ================= DESKTOP LAYOUT ================= */}
      <div className="hidden lg:grid lg:grid-cols-[420px_1fr] gap-12">

        {/* LEFT SIDE */}
        <div className="flex flex-col gap-5">

          {services.map((serviceItem, index) => {

            const isActive = activeService === index;

            return (
              <button
                key={index}
                onClick={() => setActiveService(index)}
                className={`
                  flex items-center justify-between
                  px-6 py-5 rounded-xl
                  text-left text-lg font-semibold
                  transition-all duration-300

                  ${isActive
                    ? "bg-[#60418510] text-[#604185] border-2 border-[#604185] shadow-sm"
                    : "bg-[#01236710] text-slate-700 hover:bg-[#60418520] hover:text-[#604185]"
                  }
                `}
              >

                <span>{serviceItem.title}</span>

                <span
                  className={`transition-all duration-300 ${
                    isActive ? "translate-x-0 opacity-100" : "translate-x-2 opacity-50"
                  }`}
                >
                  <ArrowRightIcon
                    size={18}
                    color={isActive ? "#604185" : "#1e293b"}
                  />
                </span>

              </button>
            );
          })}

        </div>


        {/* RIGHT SIDE CONTENT */}
        <div className="space-y-6 max-w-2xl">

          <h3 className="text-3xl font-bold text-[#604185]">
            {service.title}
          </h3>

          {service.description.map((para, i) => (
            <p key={i} className="text-gray-600 leading-relaxed">
              {para}
            </p>
          ))}

        </div>

      </div>

    </section>
  );
}
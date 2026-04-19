import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import webDev from "@/assets/medicalcoding.jpg";
import erp from "@/assets/medicalbilling.jpg";
import software from "@/assets/accountable.jpg";
import maintenance from "@/assets/rcm.jpg";
import compliance from "@/assets/compliance.jpg";
import Button from "@/components/common-components/Button";
import { useNavigate } from "react-router-dom";

export default function ServicesSection() {
  const navigate = useNavigate();

  const services = [
    {
      title: "Medical Coding",
      image: webDev,
      description: "Accurate and compliant coding from clinical documentation.",
    },
    {
      title: "Medical Billing",
      image: erp,
      description: "Efficient claim preparation and error-free submission.",
    },
    {
      title: "Accounts Receivable Management",
      image: software,
      description: "Improving cash flow and reducing outstanding dues.",
    },
    {
      title: "End-to-End RCM",
      image: maintenance,
      description: "Complete revenue cycle support from start to payment.",
    },
    {
      title: "Compliance and Audit Support",
      image: compliance,
      description: "Ensure compliance and support audits effectively.",
    },
  ];

  // Carousel State
  const [index, setIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);

  // Responsive cards
  useEffect(() => {
    const updateCards = () => {
      if (window.innerWidth < 768) {
        setVisibleCards(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCards(2);
      } else {
        setVisibleCards(3);
      }
    };

    updateCards();
    window.addEventListener("resize", updateCards);
    return () => window.removeEventListener("resize", updateCards);
  }, []);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => {
        const maxIndex = services.length - visibleCards;
        return prev >= maxIndex ? 0 : prev + 1;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [visibleCards, services.length]);

  // Animations
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const cardAnim = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    show: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="w-full px-4 sm:px-8 lg:px-16 py-14 overflow-hidden">
      
      {/* HEADER */}
      <div className="text-center md:text-left mb-10">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          className="text-3xl font-bold text-black"
        >
          Our Services
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          transition={{ delay: 0.1 }}
          className="text-gray-600 mt-3 max-w-4xl mx-auto md:mx-0 text-xl md:text-2xl pb-6"
        >
          Comprehensive solutions designed to streamline and optimize your entire revenue cycle
        </motion.p>

        <div className="flex justify-center md:justify-start">
          <Button text="Explore More" to="/services" variant="gotobutton" />
        </div>
      </div>

      {/* CAROUSEL */}
      <div className="overflow-hidden">
        <motion.div
          className="flex transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(-${index * (100 / visibleCards)}%)`,
          }}
        >
          {services.map((service, i) => (
            <motion.div
              key={i}
              variants={cardAnim}
              className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-3"
            >
              <div className="group">
                
                {/* Image */}
                <div className="overflow-hidden rounded-xl shadow-sm">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-[180px] sm:h-[250px] object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Title */}
                <h3 className="mt-3 text-base sm:text-lg font-bold text-gray-900">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mt-1 text-lg text-gray-600 leading-relaxed">
                  {service.description}
                </p>

                {/* CTA */}
                <p
                  onClick={() => navigate("/services")}
                  className="text-lg font-bold text-[#0D3B53] mt-2 cursor-pointer hover:underline"
                >
                  Learn more ↗
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* DOTS */}
      <div className="flex justify-center gap-2 mt-8">
        {Array.from({ length: services.length - visibleCards + 1 }).map(
          (_, i) => (
            <div
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full cursor-pointer ${
                i === index ? "bg-[#0D3B53]" : "bg-gray-300"
              }`}
            />
          )
        )}
      </div>
    </section>
  );
}
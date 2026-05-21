import React from "react";

import bg from "../../assets/img/about/missionbg.png";
import mission1 from "../../assets/img/about/mission1icon.png";
import mission2 from "../../assets/img/about/mission2icon.png";
import mission3 from "../../assets/img/about/mission3icon.png";

const MissionVision = () => {
  return (
    <section
      className="relative py-24 px-6 font-[Red_Hat_Display] text-white"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-[1200px] mx-auto text-center">

        {/* heading */}
        <div
          className="flex items-center justify-center text-[#EAB308] mb-6"
          data-aos="fade-down"
        >
          <span className="w-[40px] h-[2px] bg-[#EAB308] mr-3"></span>
          Our Mission & Vision
        </div>

        <h2
          className="text-[42px] md:text-[48px] lg:text-[56px] font-bold leading-[1.2] mb-6"
          data-aos="fade-up"
        >
          Driven by{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage: "linear-gradient(90deg,#F472B6,#EAB308)",
            }}
          >
            Purpose.
          </span>{" "}
          Built for Growth.
        </h2>

        <p
          className="max-w-[720px] mx-auto text-gray-300 text-[16px] md:text-[18px] leading-[1.7] mb-16"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Logicthink Solutions is a performance-driven digital marketing
          agency with a clear mission—to help brands grow through smart
          strategy, data-driven execution, and measurable results.
        </p>

        {/* cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          <div
            className="bg-[#A9A9A9]/20 backdrop-blur-md border border-white/20 rounded-2xl p-10 text-center"
            data-aos="zoom-in"
            data-aos-delay="100"
          >
            <img src={mission1} alt="" className="mx-auto mb-6 w-12" />

            <h3 className="text-xl font-semibold mb-4">
              Our Mission
            </h3>

            <p className="text-gray-300 text-sm leading-[1.7]">
              Our mission is to help businesses grow digitally through
              innovative marketing strategies, creative branding, and
              performance-focused solutions that deliver measurable results.
            </p>
          </div>

          <div
            className="bg-[#A9A9A9]/20 backdrop-blur-md border border-white/20 rounded-2xl p-10 text-center"
            data-aos="zoom-in"
            data-aos-delay="300"
          >
            <img src={mission2} alt="" className="mx-auto mb-6 w-12" />

            <h3 className="text-xl font-semibold mb-4">
              Our Vision
            </h3>

            <p className="text-gray-300 text-sm leading-[1.7]">
              We envision becoming a trusted digital growth partner for
              brands worldwide by combining creativity, technology, and
              data-driven strategies to build long-term success.
            </p>
          </div>

          <div
            className="bg-[#A9A9A9]/20 backdrop-blur-md border border-white/20 rounded-2xl p-10 text-center"
            data-aos="zoom-in"
            data-aos-delay="500"
          >
            <img src={mission3} alt="" className="mx-auto mb-6 w-12" />

            <h3 className="text-xl font-semibold mb-4">
              Who We Are
            </h3>

            <p className="text-gray-300 text-sm leading-[1.7]">
              Logicthink Solutions is a passionate team of digital experts,
              designers, and strategists dedicated to helping brands create
              impactful online experiences and sustainable business growth.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MissionVision;
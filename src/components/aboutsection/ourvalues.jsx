import React from "react";

import valuesImg from "../../assets/img/about/values.png";
import icon from "../../assets/img/about/values-icon.png";

const ValuesSection = () => {
  return (
    <section
      className="py-24 px-6 font-[Red_Hat_Display] text-white"
      style={{
        background:
          "linear-gradient(135deg,#261B48 0%, #10123C 100%)",
      }}
    >
      <div className="max-w-[1200px] mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE */}
        <div>

          <div
            className="flex items-center text-[#EAB308] mb-6"
            data-aos="fade-right"
          >
            <span className="w-[40px] h-[2px] bg-[#EAB308] mr-3"></span>
            Our Values
          </div>

          <h2
            className="text-[40px] md:text-[48px] font-bold leading-[1.2] mb-6"
            data-aos="fade-up"
          >
            Built on{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(90deg,#F472B6,#EAB308)",
              }}
            >
              Strategy,
            </span>{" "}
            Trust, and Performance
          </h2>

          <p
            className="text-gray-300 text-[16px] md:text-[18px] leading-[1.7] mb-10"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Our values define how we think, plan, and deliver results.
            At Logicthink Solutions, we are guided by strategy,
            driven by performance, and grounded in transparency.
            Every decision we make is backed by data, focused on
            real outcomes.
          </p>

          {/* IMAGE */}
          <img
            src={valuesImg}
            alt="values"
            className="rounded-2xl w-full"
            data-aos="zoom-in"
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-6">

          {/* CARD */}
          <div
            className="flex gap-5 items-start bg-[#A8A8A8]/20 border border-white/20 backdrop-blur-md p-6 rounded-xl"
            data-aos="fade-left"
          >
            <img src={icon} alt="" className="w-8 mt-1" />

            <div>
              <h3 className="text-lg font-semibold mb-1">
                Strategy Before Action
              </h3>

              <p className="text-gray-300 text-sm leading-[1.6]">
                We believe every successful campaign starts with
                clear planning, research, and a strong strategy
                tailored to business goals and audience needs.
              </p>
            </div>
          </div>

          {/* CARD */}
          <div
            className="flex gap-5 items-start bg-[#A8A8A8]/20 border border-white/20 backdrop-blur-md p-6 rounded-xl"
            data-aos="fade-left"
            data-aos-delay="200"
          >
            <img src={icon} alt="" className="w-8 mt-1" />

            <div>
              <h3 className="text-lg font-semibold mb-1">
                Performance with Purpose
              </h3>

              <p className="text-gray-300 text-sm leading-[1.6]">
                Our focus is on delivering measurable performance
                while creating meaningful digital experiences that
                help brands grow and connect with their audience.
              </p>
            </div>
          </div>

          {/* CARD */}
          <div
            className="flex gap-5 items-start bg-[#A8A8A8]/20 border border-white/20 backdrop-blur-md p-6 rounded-xl"
            data-aos="fade-left"
            data-aos-delay="400"
          >
            <img src={icon} alt="" className="w-8 mt-1" />

            <div>
              <h3 className="text-lg font-semibold mb-1">
                Data-Driven Decisions
              </h3>

              <p className="text-gray-300 text-sm leading-[1.6]">
                We use analytics, insights, and real-time data to
                make smarter decisions that improve marketing
                performance and maximize business results.
              </p>
            </div>
          </div>

          {/* CARD */}
          <div
            className="flex gap-5 items-start bg-[#A8A8A8]/20 border border-white/20 backdrop-blur-md p-6 rounded-xl"
            data-aos="fade-left"
            data-aos-delay="600"
          >
            <img src={icon} alt="" className="w-8 mt-1" />

            <div>
              <h3 className="text-lg font-semibold mb-1">
                Creative That Converts
              </h3>

              <p className="text-gray-300 text-sm leading-[1.6]">
                Our creative approach combines design, branding,
                and marketing psychology to create impactful
                campaigns that drive engagement and conversions.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ValuesSection;
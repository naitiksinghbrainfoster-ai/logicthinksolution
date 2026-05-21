import React from "react";
import heroimg from "../../../assets/img/iphone/Group 4553.png";

const HeroAbout = () => {
  return (
    <section className="relative h-[650px] md:h-[600px] sm:h-[520px] flex items-end justify-start font-[Red_Hat_Display]">

      {/* background image */}
      <img
        src={heroimg}
        alt="about hero"
        className="absolute w-full h-full object-cover"
      />

      {/* content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 pb-[80px] md:pb-[60px] sm:pb-[40px] text-white text-left">

        {/* breadcrumb */}
            <div
  className="
  text-[#EAB308]
  flex items-center

  text-[11px]
  sm:text-[13px]
  md:text-[15px]

  mb-3
  sm:mb-4
  "
>
  <span className="w-[25px] sm:w-[35px] md:w-[40px] h-[2px] bg-[#EAB308] mr-2 sm:mr-3"></span>

  <a
    href="/"
    className="hover:text-white transition-colors duration-300"
  >
    Home
  </a>

  <span className="mx-2">|</span>

  <a
    href="/app-development"
    className="hover:text-white transition-colors duration-300"
  >
    App Development
  </a>
</div>

        {/* heading */}
        <h1 className="text-[64px] lg:text-[76px] md:text-[42px] sm:text-[32px] font-bold leading-[1.2] mb-6">
         IPhone Application
        </h1>

        {/* description */}
        <p className="hidden md:block text-gray-300 text-[18px] md:text-[16px] lg:max-w-[950px] md:max-w-[700px] leading-[1.7]">
         Create high-performance iPhone applications with innovative mobile
  solutions designed to deliver smooth functionality, premium user
  experiences, and scalable business growth on iOS devices.
        </p>

      </div>
    </section>
  );
};

export default HeroAbout;
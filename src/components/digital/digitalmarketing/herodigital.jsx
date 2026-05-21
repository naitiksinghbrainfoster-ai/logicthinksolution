import React from "react";
import heroimg from "../../../assets/img/digital/digitalhero.png";
import { Link } from "react-router-dom";
const HeroAbout = () => {
  return (
    <section className="relative h-[650px] md:h-[600px] sm:h-[520px]  flex items-end justify-start font-[Red_Hat_Display] bg-[rgb(16,18,60)] ">

      {/* background image */}
      <img
        src={heroimg}
        alt="about hero"
        className="absolute w-full h-full object-cover"
      />

      {/* content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 pb-[80px] md:pb-[60px] sm:pb-[40px] text-white text-left">

        {/* breadcrumb */}
        <div className="text-[#EAB308] mb-4 text-sm md:text-base flex items-center">
  <span className="w-[40px] h-[2px] bg-[#EAB308] mr-3"></span>

  <Link to="/" className="hover:underline">
    Home
  </Link>

  
</div>

        {/* heading */}
        <h1 className="text-[64px] lg:text-[76px] md:text-[42px] sm:text-[32px] font-bold leading-[1.2] mb-6">
          Digital Marketing
        </h1>

        {/* description */}
        <p className="hidden md:block text-gray-300 text-[18px] md:text-[16px] lg:max-w-[950px] md:max-w-[700px] leading-[1.7]">
          We as digital marketers help our clients by offering technology
          driven facilities and in identifying the potential partners.
        </p>

      </div>
    </section>
  );
};

export default HeroAbout;
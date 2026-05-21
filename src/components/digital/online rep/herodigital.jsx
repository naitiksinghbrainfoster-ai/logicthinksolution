import React from "react";
import heroimg from "../../../assets/img/onlinerep/Group 4553.png";

const HeroAbout = () => {
  return (
    <section
      className="
      relative
      h-[430px]
      sm:h-[500px]
      md:h-[580px]
      lg:h-[650px]
      flex items-center md:items-end
      font-[Red_Hat_Display]
      bg-[rgb(16,18,60)]
      overflow-hidden
      "
    >
      {/* Background Image */}
      <img
        src={heroimg}
        alt="about hero"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-[rgba(16,18,60,0.6)]"></div>

      {/* Content */}
      <div
        className="
        relative z-10
        max-w-7xl
        mx-auto
        w-full

        px-4
        sm:px-6
        lg:px-8

        pt-[90px]
        sm:pt-[110px]
        md:pt-0

        pb-[30px]
        sm:pb-[40px]
        md:pb-[60px]
        lg:pb-[80px]

        text-white
        "
      >
        {/* Breadcrumb */}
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
    href="/digital-marketing"
    className="hover:text-white transition-colors duration-300"
  >
    Digital Marketing
  </a>
</div>

        {/* Heading */}
        <h1
          className="
          font-bold
          leading-[1.1]

          mb-3
          sm:mb-4

          text-[26px]
          sm:text-[34px]
          md:text-[48px]
          lg:text-[60px]
          xl:text-[70px]

          max-w-[900px]
          "
        >
          Online Reputation
        </h1>

        {/* Description */}
        <p
          className="
          text-gray-300
          leading-[1.7]

          text-[13px]
          sm:text-[14px]
          md:text-[15px]
          lg:text-[17px]

          max-w-full
          sm:max-w-[90%]
          md:max-w-[600px]
          lg:max-w-[850px]
          "
        >
           Protect and strengthen your digital image with reputation management
  strategies designed to build credibility, improve customer trust, and
  maintain a positive online presence across all platforms.
        </p>
      </div>
    </section>
  );
};

export default HeroAbout;
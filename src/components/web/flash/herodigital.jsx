import React from "react";
import heroimg from "../../../assets/img/flash/Group 4553.png";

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
      justify-start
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
      <div className="absolute inset-0 bg-black/55"></div>

      {/* Content */}
      <div
        className="
        relative z-10
        max-w-7xl
        mx-auto
        w-full

        px-4
        sm:px-6
        md:px-8

        pt-[90px]
        sm:pt-[110px]
        md:pt-0

        pb-[30px]
        sm:pb-[40px]
        md:pb-[60px]
        lg:pb-[80px]

        text-white
        text-left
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
    href="/web-design-development"
    className="hover:text-white transition-colors duration-300"
  >
    Web Development
  </a>
</div>

        {/* Heading */}
        <h1
          className="
          font-bold
          capitalize
          leading-[1.1]

          mb-3
          sm:mb-5

          text-[24px]
          sm:text-[34px]
          md:text-[48px]
          lg:text-[64px]
          xl:text-[76px]

          max-w-[950px]
          "
        >
          Flash Multimedia
        </h1>

        {/* Description */}
        <p
          className="
          text-gray-300
          leading-[1.7]

          text-[13px]
          sm:text-[14px]
          md:text-[16px]
          lg:text-[18px]

          max-w-full
          sm:max-w-[90%]
          md:max-w-[700px]
          lg:max-w-[950px]
          "
        >
          Deliver engaging digital experiences with creative flash multimedia
  solutions designed to combine animation, visuals, and interactive content
  that capture attention and enhance brand communication.
        </p>
      </div>
    </section>
  );
};

export default HeroAbout;
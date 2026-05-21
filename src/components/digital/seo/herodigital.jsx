import React from "react";
import heroimg from "../../../assets/img/seo/Group 4553.png";

const HeroAbout = () => {
  return (
    <section
      className="
      relative
      h-[430px]
      sm:h-[500px]
      md:h-[520px]
      lg:h-[600px]
      xl:h-[650px]
      flex items-center md:items-end
      justify-start
      font-[Red_Hat_Display]
      overflow-hidden
      bg-[rgb(16,18,60)]
      "
    >
      {/* Background Image */}
      <img
        src={heroimg}
        alt="about hero"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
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

        pb-[35px]
        sm:pb-[45px]
        md:pb-[55px]
        lg:pb-[70px]
        xl:pb-[80px]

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
          leading-[1.15]

          mb-3
          sm:mb-4

          text-[28px]
          sm:text-[38px]
          md:text-[48px]
          lg:text-[56px]
          xl:text-[64px]

          max-w-[950px]
          "
        >
          Search Engine Optimization
        </h1>

        {/* Description */}
        <p
          className="
          text-gray-300
          leading-[1.7]

          text-[14px]
          sm:text-[15px]
          md:text-[16px]
          lg:text-[18px]

          max-w-full
          sm:max-w-[90%]
          md:max-w-[650px]
          lg:max-w-[900px]
          "
        >
         Boost your online visibility and drive targeted traffic with strategic SEO
  solutions designed to improve rankings, increase organic growth, and help
  your business stay ahead in competitive search results.
        </p>
      </div>
    </section>
  );
};

export default HeroAbout;
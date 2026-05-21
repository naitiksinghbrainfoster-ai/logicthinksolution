import React from "react";
import heroimg from "../../assets/img/about/heroabout.png";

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
      overflow-hidden
      font-[Red_Hat_Display]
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
        w-full
        max-w-[1200px]
        mx-auto

        px-4
        sm:px-6
        md:px-8

        pt-[90px]
        sm:pt-[110px]
        md:pt-0

        pb-8
        sm:pb-12
        md:pb-16
        lg:pb-20

        text-white
        "
      >
        {/* Breadcrumb */}
        <div
          className="
          flex items-center
          text-[#EAB308]

          text-[11px]
          sm:text-[13px]
          md:text-[15px]

          mb-3
          sm:mb-4
          "
        >
          <span className="w-[25px] sm:w-[35px] h-[2px] bg-[#EAB308] mr-2 sm:mr-3"></span>
          Home 
        </div>

        {/* Heading */}
        <h1
          className="
          font-bold
          leading-[1.1]

          mb-3
          sm:mb-5

          text-[28px]
          sm:text-[40px]
          md:text-[52px]
          lg:text-[64px]

          max-w-[950px]
          "
        >
         Privacy Policy
        </h1>

        {/* Description */}
        <p
          className="
          text-gray-200
          leading-[1.7]

          text-[14px]
          sm:text-[15px]
          md:text-[17px]
          lg:text-[18px]

          max-w-full
          sm:max-w-[90%]
          md:max-w-[700px]
          lg:max-w-[950px]
          "
        >
        We are committed to maintaining the privacy and security of our users. Explore how Logic Think Solutions collects, stores, and uses information to enhance your experience and keep your data protected.
        </p>
      </div>
    </section>
  );
};

export default HeroAbout;
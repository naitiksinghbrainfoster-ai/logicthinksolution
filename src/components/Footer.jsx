import footerBg from '../assets/img/footerbg.png'
import logo from '../assets/image 652.svg'

import mapIcon from '../assets/img/footermap.svg'
import phoneIcon from '../assets/img/footerphone.svg'
import mailIcon from '../assets/img/footermail.svg'

import instagram from '../assets/img/footerinstagram.svg'
import facebook from '../assets/img/footerfacebook.svg'
import whatsapp from '../assets/img/footerwhatsapp.svg'
import linkedin from '../assets/img/footerlinkedin.svg'

import { Link } from 'react-router-dom'

export default function FooterSubscribeSection() {
  return (
    <section className="relative pt-32 pb-16 text-white overflow-hidden">

      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${footerBg})` }}
      />
      <div className="absolute inset-0" />

      {/* ================= SUBSCRIBE BOX ================= */}
      <div className="relative max-w-7xl mx-auto px-6">
        <div
          className="
          bg-white/5 backdrop-blur-md
          border border-white/10
          rounded-[28px]
          px-14 py-12
          flex flex-col lg:flex-row
          items-center justify-between
          gap-14
        "
        >

          {/* LEFT TEXT */}
          <h2 className="text-[34px] lg:text-[38px] font-semibold leading-tight">
            Get Growth{' '}
            <span className="bg-gradient-to-r from-[#F472B6] to-[#EAB308] bg-clip-text text-transparent">
              Insights
            </span>
            <br />
            In Your Inbox
          </h2>

          {/* RIGHT FORM */}
          <div className="flex w-full lg:w-[520px] flex-col gap-4">
            <input
              type="email"
              placeholder="Email Address"
              className="
                h-[52px]
                rounded-full
                px-6
                text-sm
                text-black
                outline-none
              "
            />

            <button
              className="
                h-[52px]
                rounded-full
                font-medium
                text-white
                bg-gradient-to-r from-[#F472B6] to-[#7C3AED]
                hover:opacity-90
                transition
              "
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* ================= FOOTER CONTENT ================= */}
      <div className="relative max-w-7xl mx-auto px-6 mt-24 grid lg:grid-cols-4 gap-16">

        {/* BRAND */}
        <div>
          <img src={logo} className="h-10 mb-6" alt="logo" />

          <p className="text-white/70 text-[15px] leading-relaxed">
            Logicthink Solutions is a performance-driven digital marketing agency
            helping modern brands grow through strategic planning, creative
            execution, and data-backed optimization. We focus on measurable
            results, transparency, and long-term digital success.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 className="text-lg font-semibold mb-6 underline underline-offset-8">
            Quick Links
          </h4>

      <ul className="space-y-3 text-[15px] text-white/80">

  <li>
    <a href="https://logicthinksolutions.com/" className="hover:text-[#EAB308] transition">
      Home
    </a>
  </li>

  <li>
    <a href="/about" className="hover:text-[#EAB308] transition">
      About Us
    </a>
  </li>

  <li>
    <a href="/digital-marketing" className="hover:text-[#EAB308] transition">
      Digital Marketing
    </a>
  </li>

  <li>
    <a href="/web-design-development" className="hover:text-[#EAB308] transition">
      Web Development
    </a>
  </li>

  <li>
    <a href="/app-development" className="hover:text-[#EAB308] transition">
      App Development
    </a>
  </li>

  <li>
    <a href="/contact" className="hover:text-[#EAB308] transition">
      Contact Us
    </a>
  </li>

</ul>
        </div>

        {/* SERVICES */}
        <div>
          <h4 className="text-lg font-semibold mb-6 underline underline-offset-8">
            Services
          </h4>

       <ul className="space-y-3 text-[15px] text-white/80">

  <li>
    <a
      href="/digital-marketing/search-engine-optimization"
      className="hover:text-[#EAB308] transition"
    >
      Search Engine Optimization
    </a>
  </li>

  <li>
    <a
      href="/digital-marketing/pay-per-click"
      className="hover:text-[#EAB308] transition"
    >
      Pay-Per-Click Advertising
    </a>
  </li>

  <li>
    <a
      href="/digital-marketing/social-media-marketing"
      className="hover:text-[#EAB308] transition"
    >
      Social Media Marketing
    </a>
  </li>

  <li>
    <a
      href="/web-design-development/content-management"
      className="hover:text-[#EAB308] transition"
    >
      Content Marketing
    </a>
  </li>

  <li>
    <a
      href="/web-design-development/branding-logo-design"
      className="hover:text-[#EAB308] transition"
    >
      Branding & Creative Design
    </a>
  </li>

  <li>
    <a
      href="/web-design-development/ecommerce-development"
      className="hover:text-[#EAB308] transition"
    >
      Ecommerce Development
    </a>
  </li>

</ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="text-lg font-semibold mb-6 underline underline-offset-8">
            Contact Info
          </h4>

          <div className="space-y-4 text-[15px] text-white/80">

            {/* ADDRESS */}
            <a
              href="https://www.google.com/maps/place/LOGICTHINK+SOLUTIONS+PRIVATE+LIMITED/@28.5920511,77.424017,17z/data=!3m1!4b1!4m6!3m5!1s0x390cef31c601d323:0x9183ad7a368c4887!8m2!3d28.5920511!4d77.424017!16s%2Fg%2F11k4l4dk4g?hl=en&entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 hover:text-[#EAB308] transition"
            >
              <img src={mapIcon} className="w-4 mt-1" alt="map" />
              <span>NX-One, Greater Noida West</span>
            </a>

            {/* PHONE */}
            <a
              href="tel:+919560037075"
              className="flex items-center gap-3 hover:text-[#EAB308] transition"
            >
              <img src={phoneIcon} className="w-4" alt="phone" />
              <span>+91-9560037075</span>
            </a>

            {/* EMAIL */}
            <a
              href="mailto:lokeshlogicthinksolutions@gmail.com"
              className="flex items-center gap-3 hover:text-[#EAB308] transition"
            >
              <img src={mailIcon} className="w-4" alt="mail" />
              <span>lokeshlogicthinksolutions@gmail.com</span>
            </a>

          </div>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4 mt-6">

            <a
              href="https://www.instagram.com/_logicthink_solutions/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={instagram}
                className="w-6 cursor-pointer hover:scale-110 transition"
                alt="instagram"
              />
            </a>

            <a
              href="https://www.facebook.com/Logicthinksolution/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={facebook}
                className="w-6 cursor-pointer hover:scale-110 transition"
                alt="facebook"
              />
            </a>

            <a
              href="https://wa.me/919560037075"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={whatsapp}
                className="w-6 cursor-pointer hover:scale-110 transition"
                alt="whatsapp"
              />
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={linkedin}
                className="w-6 cursor-pointer hover:scale-110 transition"
                alt="linkedin"
              />
            </a>

          </div>
        </div>
      </div>

      {/* ================= BOTTOM BAR ================= */}
      <div className="relative max-w-7xl mx-auto px-6 mt-16 pt-6 border-t border-white/50 flex flex-col md:flex-row justify-between text-white/60 text-sm">

        <p>
          © 2026 www.logicthinksolutions.com All Rights Reserved.
        </p>

     <div className="flex gap-6 mt-4 md:mt-0">



  <a
    href="/refund-policy"
    className="hover:text-[#EAB308] transition"
  >
    Refund Policy
  </a>

  <a
    href="/terms-condition"
    className="hover:text-[#EAB308] transition"
  >
    Terms & Condition
  </a>

</div>
      </div>
    </section>
  )
}
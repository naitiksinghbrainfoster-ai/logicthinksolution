import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../assets/image 652.svg'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState(null)

  const menuClass = ({ isActive }) =>
    isActive
      ? "text-yellow-400 cursor-pointer"
      : "text-white hover:text-yellow-400 cursor-pointer"
  return (
    <header className="absolute top-6 left-0 w-full z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <NavLink to="/">
          <img src={logo} alt="Logic Think Solutions" className="h-12" />
        </NavLink>

        {/* Desktop Menu */}
{/* Desktop Menu */}
<ul className="hidden md:flex items-center gap-7 text-sm font-medium">

  <li>
    <NavLink to="/" className={menuClass}>
      Home
    </NavLink>
  </li>

  <li>
    <NavLink to="/about" className={menuClass}>
      About
    </NavLink>
  </li>

  {/* Digital Marketing */}
  <li className="relative group text-white">
    <NavLink
      to="/digital-marketing"
      className="hover:text-yellow-400 flex items-center gap-1 py-2"
    >
      Digital Marketing ▾
    </NavLink>

    <ul className="absolute left-0 top-full w-72 bg-[#0B1220]/95 border border-[#1E293B] rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">

      <li className="px-5 py-3 hover:text-yellow-400">
        <NavLink to="/digital-marketing/search-engine-optimization">
          Search Engine Optimization
        </NavLink>
      </li>

      <li className="px-5 py-3 hover:text-yellow-400">
        <NavLink to="/digital-marketing/pay-per-click">
          Pay Per Click
        </NavLink>
      </li>

      <li className="px-5 py-3 hover:text-yellow-400">
        <NavLink to="/digital-marketing/social-media-marketing">
          Social Media Marketing
        </NavLink>
      </li>

      <li className="px-5 py-3 hover:text-yellow-400">
        <NavLink to="/digital-marketing/brand-management">
          Brand Management
        </NavLink>
      </li>

      <li className="px-5 py-3 hover:text-yellow-400">
        <NavLink to="/digital-marketing/online-reputation-management">
          Online Reputation Management
        </NavLink>
      </li>

      <li className="px-5 py-3 hover:text-yellow-400">
        <NavLink to="/digital-marketing/app-store-optimization">
          App Store Optimization
        </NavLink>
      </li>

      <li className="px-5 py-3 hover:text-yellow-400">
        <NavLink to="/digital-marketing/guest-blogging-services">
          Guest Blogging Services
        </NavLink>
      </li>

    </ul>
  </li>

  {/* Web Development */}
  <li className="relative group text-white">
    <NavLink
      to="/web-design-development"
      className="hover:text-yellow-400 flex items-center gap-1 py-2"
    >
      Web Development ▾
    </NavLink>

    <ul className="absolute left-0 top-full w-72 max-h-[400px] overflow-y-auto bg-[#0B1220]/95 border border-[#1E293B] rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">

      <li className="px-5 py-3 hover:bg-[#111827] hover:text-yellow-400">
        <NavLink to="/web-design-development/branding-logo-design">Branding Logo Design</NavLink>
      </li>

      <li className="px-5 py-3 hover:bg-[#111827] hover:text-yellow-400">
        <NavLink to="/web-design-development/dedicated-developer-designer">Dedicated Developer Designer</NavLink>
      </li>

      <li className="px-5 py-3 hover:bg-[#111827] hover:text-yellow-400">
        <NavLink to="/web-design-development/content-management">Content Management</NavLink>
      </li>

      <li className="px-5 py-3 hover:bg-[#111827] hover:text-yellow-400">
        <NavLink to="/web-design-development/ecommerce-development">Ecommerce Development</NavLink>
      </li>

      <li className="px-5 py-3 hover:bg-[#111827] hover:text-yellow-400">
        <NavLink to="/web-design-development/web-design-build">Web Design Build</NavLink>
      </li>

      <li className="px-5 py-3 hover:bg-[#111827] hover:text-yellow-400">
        <NavLink to="/web-design-development/flash-multimedia">Flash Multimedia</NavLink>
      </li>

      <li className="px-5 py-3 hover:bg-[#111827] hover:text-yellow-400">
        <NavLink to="/web-design-development/magento-development">Magento Development</NavLink>
      </li>

      <li className="px-5 py-3 hover:bg-[#111827] hover:text-yellow-400">
        <NavLink to="/web-design-development/shopify-development">Shopify Development</NavLink>
      </li>

      <li className="px-5 py-3 hover:bg-[#111827] hover:text-yellow-400">
        <NavLink to="/web-design-development/video-production-animations">Video Production</NavLink>
      </li>

      <li className="px-5 py-3 hover:bg-[#111827] hover:text-yellow-400">
        <NavLink to="/web-design-development/website-redesigning-services">Website Redesigning</NavLink>
      </li>

      <li className="px-5 py-3 hover:bg-[#111827] hover:text-yellow-400">
        <NavLink to="/web-design-development/wordpress-development">WordPress Development</NavLink>
      </li>

    </ul>
  </li>

  {/* App Development */}
  <li className="relative group text-white">
    <NavLink
      to="/app-development"
      className="hover:text-yellow-400 flex items-center gap-1 py-2"
    >
      App Development ▾
    </NavLink>

    <ul className="absolute left-0 top-full w-72 bg-[#0B1220]/95 border border-[#1E293B] rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">

      <li className="px-5 py-3 hover:bg-[#111827] hover:text-yellow-400">
        <NavLink to="/app-development/flutter-app-development">Flutter App Development</NavLink>
      </li>

      <li className="px-5 py-3 hover:bg-[#111827] hover:text-yellow-400">
        <NavLink to="/app-development/iphone-apps">IPhone Apps</NavLink>
      </li>

      <li className="px-5 py-3 hover:bg-[#111827] hover:text-yellow-400">
        <NavLink to="/app-development/tablet-apps-ipad-apps">Tablet Apps | IPAD Apps</NavLink>
      </li>

      <li className="px-5 py-3 hover:bg-[#111827] hover:text-yellow-400">
        <NavLink to="/app-development/mobile-application-development">Mobile Application Development</NavLink>
      </li>

      <li className="px-5 py-3 hover:bg-[#111827] hover:text-yellow-400">
        <NavLink to="/app-development/react-native-app-development">React Native App Development</NavLink>
      </li>

    </ul>
  </li>

  {/* Contact */}
  <li>
    <NavLink to="/contact" className={menuClass}>
      Contact
    </NavLink>
  </li>

</ul>
         

        {/* Desktop Button */}
        <a
  href="/contact"
  className="hidden md:block px-5 py-2 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-105"
  style={{
    background: 'linear-gradient(90deg, #F472B6, #7C3AED)'
  }}
>
  <span className="hover:text-[#EAB308] transition-colors duration-300">
    Get Started
  </span>
</a>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path
                d="M6 6L18 18M18 6L6 18"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 6H21M3 12H21M3 18H21"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
    {open && (
  <div className="md:hidden mx-6 mt-4 rounded-2xl bg-[#0B1220]/95 backdrop-blur border border-[#1E293B]">
    
    <ul className="flex flex-col text-sm font-medium divide-y divide-[#1E293B]">

      {/* Home */}
      <li className="px-6 py-4">
        <NavLink to="/" className={menuClass}>Home</NavLink>
      </li>

      {/* About */}
      <li className="px-6 py-4">
        <NavLink to="/about" className={menuClass}>About</NavLink>
      </li>

      {/* Digital Marketing */}
      <li className="px-6 py-4">
        <div
          onClick={() => setOpenMenu(openMenu === "digital" ? null : "digital")}
          className="flex justify-between items-center text-white cursor-pointer"
        >
          Digital Marketing
          <span>{openMenu === "digital" ? "−" : "+"}</span>
        </div>

        {openMenu === "digital" && (
         <ul className="mt-3 space-y-2 text-gray-300">
  <li>
    <NavLink to="/digital-marketing/search-engine-optimization">
      Search Engine Optimization
    </NavLink>
  </li>

  <li>
    <NavLink to="/digital-marketing/pay-per-click">
      Pay Per Click
    </NavLink>
  </li>

  <li>
    <NavLink to="/digital-marketing/social-media-marketing">
      Social Media Marketing
    </NavLink>
  </li>

  <li>
    <NavLink to="/digital-marketing/brand-management">
      Brand Management
    </NavLink>
  </li>

  <li>
    <NavLink to="/digital-marketing/online-reputation-management">
      Online Reputation Management
    </NavLink>
  </li>

  <li>
    <NavLink to="/digital-marketing/app-store-optimization">
      App Store Optimization
    </NavLink>
  </li>

  <li>
    <NavLink to="/digital-marketing/guest-blogging-services">
      Guest Blogging Services
    </NavLink>
  </li>
</ul>
        )}
      </li>

      {/* Web Development */}
      <li className="px-6 py-4">
        <div
          onClick={() => setOpenMenu(openMenu === "web" ? null : "web")}
          className="flex justify-between items-center text-white cursor-pointer"
        >
          Web Development
          <span>{openMenu === "web" ? "−" : "+"}</span>
        </div>

        {openMenu === "web" && (
       <ul className="mt-3 space-y-3 text-gray-300 text-[15px] leading-6 max-h-[250px] overflow-y-auto">
  <li><NavLink to="/web-design-development/branding-logo-design">Branding Logo Design</NavLink></li>
  <li><NavLink to="/web-design-development/dedicated-developer-designer">Dedicated Developer Designer</NavLink></li>
  <li><NavLink to="/web-design-development/content-management">Content Management</NavLink></li>
  <li><NavLink to="/web-design-development/ecommerce-development">Ecommerce Development</NavLink></li>
  <li><NavLink to="/web-design-development/web-design-build">Web Design Build</NavLink></li>
  <li><NavLink to="/web-design-development/flash-multimedia">Flash Multimedia</NavLink></li>
  <li><NavLink to="/web-design-development/magento-development">Magento Development</NavLink></li>
  <li><NavLink to="/web-design-development/shopify-development">Shopify Development</NavLink></li>
  <li><NavLink to="/web-design-development/video-production-animations">Video Production</NavLink></li>
  <li><NavLink to="/web-design-development/website-redesigning-services">Website Redesigning</NavLink></li>
  <li><NavLink to="/web-design-development/wordpress-development">WordPress Development</NavLink></li>
</ul>
        )}
      </li>

      {/* App Development */}
      <li className="px-6 py-4">
        <div
          // eslint-disable-next-line no-undef
          onClick={() => setOpenMenu(openMenu === "app" ? null : "app")}
          className="flex justify-between items-center text-white cursor-pointer"
        >
          App Development
          <span>{openMenu === "app" ? "−" : "+"}</span>
        </div>

        {openMenu === "app" && (
       <ul className="mt-3 space-y-3 text-gray-300 text-[15px] leading-6">
  <li><NavLink to="/app-development/flutter-app-development">Flutter App Development</NavLink></li>
  <li><NavLink to="/app-development/iphone-apps">iPhone App Development</NavLink></li>
  <li><NavLink to="/app-development/mobile-application-development">Mobile Application Development</NavLink></li>
  <li><NavLink to="/app-development/react-native-app-development">React Native App Development</NavLink></li>
</ul>
        )}
      </li>

      {/* Button */}
      <li className="px-6 py-4">
       <a
  href="/contact"
  className="block w-full py-3 rounded-full font-semibold text-white text-center bg-gradient-to-r from-pink-500 to-purple-500 transition-all duration-300 hover:scale-105"
>
  <span className="hover:text-[#EAB308] transition-colors duration-300">
    Get Started
  </span>
</a>
      </li>

    </ul>
  </div>
)}
     
    </header>
  )
}
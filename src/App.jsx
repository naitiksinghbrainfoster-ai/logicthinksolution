import Header from "./components/Header"
import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Termcondition from "./pages/termcondition"
import Refund from "./pages/Refund"
import whatsappIcon from './assets/ic_baseline-whatsapp.svg'

// Digital
import DigitalMarketing from "./pages/digitalmarketingp/digitalmarketing"
import SEO from "./pages/digitalmarketingp/seo"
import PPC from "./pages/digitalmarketingp/ppc"
import BRAND from "./pages/digitalmarketingp/brand"
import Online from "./pages/digitalmarketingp/online"
import SMM from "./pages/digitalmarketingp/smm"
import ASO from "./pages/digitalmarketingp/aso"
import GBS from "./pages/digitalmarketingp/gbs"

// Web 
import Branding from "./pages/webdevelop/bld"
import Content from "./pages/webdevelop/content"
import Dedicated from "./pages/webdevelop/Dedicated"
import Ecommerce from "./pages/webdevelop/ecommerce"
import Flash from "./pages/webdevelop/flash"
import Magento from "./pages/webdevelop/magento"
import Shopify from "./pages/webdevelop/shopify"
import Video from "./pages/webdevelop/video"
import Webpages from "./pages/webdevelop/webpages"
import Wbdpages from "./pages/webdevelop/wbdpages"
import Websiterep from "./pages/webdevelop/websiterep"
import Wordpress from "./pages/webdevelop/wordpress"

// App
import Andriod from "./pages/app/andriod"
import Flutter from "./pages/app/flutter"
import Ipad from "./pages/app/ipad"
import Iphone from "./pages/app/iphone"
import Mobile from "./pages/app/mobile"
import React from "./pages/app/react"


import './App.css'

import { Routes, Route } from "react-router-dom"

import AOS from "aos"
import "aos/dist/aos.css"
import { useEffect } from "react"

export default function App() {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out"
    })
  }, [])

  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
         <Route path="/contact" element={<Contact />} />
<Route path="/refund-policy" element={<Refund />} />
<Route path="/terms-condition" element={<Termcondition />} />

        {/* Digital */}
        <Route path="/digital-marketing" element={<DigitalMarketing />} />
        <Route path="/digital-marketing/search-engine-optimization" element={<SEO />} />
        <Route path="/digital-marketing/pay-per-click" element={<PPC />} />
        <Route path="/digital-marketing/brand-management" element={<BRAND />} />
        <Route path="/digital-marketing/online-reputation-management" element={<Online />} />
        <Route path="/digital-marketing/social-media-marketing" element={<SMM />} />
        <Route path="/digital-marketing/app-store-optimization" element={<ASO />} />
        <Route path="/digital-marketing/guest-blogging-services" element={<GBS />} />

        {/* Web Development  */}
        <Route path="/web-design-development" element={<Webpages />} />
        <Route path="/web-design-development/branding-logo-design" element={<Branding />} />
        <Route path="/web-design-development/dedicated-developer-designer" element={<Dedicated />} />
        <Route path="/web-design-development/content-management" element={<Content />} />
        <Route path="/web-design-development/ecommerce-development" element={<Ecommerce />} />
        <Route path="/web-design-development/web-design-build" element={<Wbdpages />} />
        <Route path="/web-design-development/flash-multimedia" element={<Flash />} />
        <Route path="/web-design-development/magento-development" element={<Magento />} />
        <Route path="/web-design-development/shopify-development" element={<Shopify />} />
        <Route path="/web-design-development/video-production-animations" element={<Video />} />
        <Route path="/web-design-development/website-redesigning-services" element={<Websiterep />} />
        <Route path="/web-design-development/wordpress-development" element={<Wordpress />} />

        {/* App Development */}
         <Route path="/app-development" element={<Andriod />} />
        <Route path="/app-development/flutter-app-development" element={<Flutter />} />
        <Route path="/app-development/iphone-apps" element={<Iphone />} />
        <Route path="/app-development/tablet-apps-ipad-apps" element={<Ipad />} />
        <Route path="/app-development/mobile-application-development" element={<Mobile />} />
        <Route path="/app-development/react-native-app-development" element={<React />} />
      </Routes>
       {/* Floating WhatsApp Button */}
   <a
  href="https://wa.me/919560037075"
  target="_blank"
  rel="noopener noreferrer"
  className="
    fixed
    bottom-6
    right-6
    z-[9999]
    flex
    items-center
    justify-center
    hover:scale-110
    transition-all
    duration-300
  "
>
  <img
    src={whatsappIcon}
    alt="WhatsApp"
    className="w-16 h-16"
  />
</a>
    </>
  )
}
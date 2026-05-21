import digitalIcon from "../../../assets/img/Magento/lineicons_magento.png"
import leftImg from "../../../assets/img/Magento/image 639.png"
import rightImg from "../../../assets/img/Magento/image 640.png"
import banner from "../../../assets/img/Magento/image 638.png"

export default function DigitalLeft() {
  return (
    <div className="lg:col-span-2">

      {/* Top Banner */}
      <img src={banner} className="rounded-xl mb-8 w-full" />

      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <img src={digitalIcon} className="w-8" />
        <h1 className="text-2xl font-bold text-white">
         Magento Development
        </h1>
      </div>

      {/* Paragraph */}
      <p className="text-gray-200 leading-7 mb-6  text-lg">
       Logicthink Solutions is your one-stop shop for unmatched Magento development services that can boost your online visibility and enable your e-commerce ventures. Our team of seasoned professionals is committed to realizing your vision with state-of-the-art Magento solutions made specifically to fit your company's particular requirements.
      </p>

      <p className="text-gray-200 leading-7 mb-6 text-lg">
       - Tailored Solutions: Crafted for your uniqueness, our Magento development seamlessly integrates with your brand identity and goals. <br/>
- Robust and Scalable: Whether small or large, we use Magento's strength to build e-commerce platforms that grow with your business.<br/>
- Advanced Technology: Staying tech-forward, we ensure your website is secure, fast, and incorporates the latest in Magento development.<br/>
- User-Centric Design: Prioritizing ease, we design websites for a seamless and enjoyable shopping experience.
      </p>

      

      {/* Two Images */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <img src={leftImg} className="rounded-lg w-full" />
        <img src={rightImg} className="rounded-lg w-full" />
      </div>

      {/* Bottom Text */}
      <p className="text-gray-200 leading-7 text-lg mb-6">
       Set out on a digitally superior journey with Logicthink Solutions. We start our streamlined Magento development process with a thorough consultation to determine your company's objectives. After that, our staff creates a Magento solution specifically suited to your needs. Thorough testing guarantees a faultless website, and our dedication to continuous assistance after deployment guarantees your success moving forward. <br/>
Elevate Your E-commerce Experience with Logicthink Solutions:
Are you prepared to grow your online business? For Magento development services that combine functionality, innovation, and a user-centric mindset, choose Logicthink Solutions. Get in touch with us right now to talk about your Magento development requirements and start your path to digital brilliance.
      </p>
      


    </div>
  )
}
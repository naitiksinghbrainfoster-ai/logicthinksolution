import digitalIcon from "../../../assets/img/shopify/hugeicons_shopify.png"
import leftImg from "../../../assets/img/shopify/image 639.png"
import rightImg from "../../../assets/img/shopify/image 640.png"
import banner from "../../../assets/img/shopify/image 638.png"

export default function DigitalLeft() {
  return (
    <div className="lg:col-span-2">

      {/* Top Banner */}
      <img src={banner} className="rounded-xl mb-8 w-full" />

      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <img src={digitalIcon} className="w-8" />
        <h1 className="text-2xl font-bold text-white">
         Shopify Development
        </h1>
      </div>

      {/* Paragraph */}
      <p className="text-gray-200 leading-7 mb-6  text-lg">
       Leverage Shopify's capabilities to take your company to new heights. Shopify offers a strong platform that improves your brand's visibility, enables smooth transactions, and fosters user engagement, all while promoting business success. Logicthink Solutions Shopify Development services are intended to maximize the capabilities of this platform and guarantee the success of your online enterprise in the digital sphere. Join forces with us to unlock Shopify's full potential and grow your online business!
      </p>

      <p className="text-gray-200 leading-7 mb-6 text-lg">
      - Beautiful Storefronts: Create a distinctive and eye-catching online store that captures the spirit of your company to draw in and keep clients. <br/>
- Customized Approaches for Your Enterprise: With our experience, you can flawlessly customize your Shopify store to meet your business objectives, whether you are a startup or an established company. <br/>
- User-Centric Design for Seamless Experiences: Give top priority to a seamless and enjoyable user experience, enabling happy customers to navigate and make transactions with ease. <br/>
- Mobile-Responsive Excellence: Make sure your e-commerce platform is user-friendly and attractive on all kinds of devices so that you can reach your audience anywhere. <br/>
- Enhance with Shopify Apps: Discover a wide range of Shopify apps to incorporate engaging elements into your online store, increasing traffic and optimizing workflow. Convert your Shopify store into an engaging web portal.
      </p>



      {/* Two Images */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <img src={leftImg} className="rounded-lg w-full" />
        <img src={rightImg} className="rounded-lg w-full" />
      </div>

      {/* Bottom Text */}
      <p className="text-gray-200 leading-7 text-lg mb-6">
       Are you prepared to fulfill your dreams of being an internet retailer? Visit www.logicthinksolutions.com/shopify-development.html to learn more about the world of Shopify development. Together, let's create a Shopify store that goes above and beyond your expectations. Collaborate with Logicthink Solutions to grow your audience, improve your online presence, and succeed in the digital sphere. Make a strong online impression with our knowledgeable help!
      </p>



    </div>
  )
}
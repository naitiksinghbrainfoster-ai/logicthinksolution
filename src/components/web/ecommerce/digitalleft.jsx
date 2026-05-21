import digitalIcon from "../../../assets/img/ecommerce/Group 4645.png"
import leftImg from "../../../assets/img/ecommerce/image 639.png"
import rightImg from "../../../assets/img/ecommerce/image 640.png"
import banner from "../../../assets/img/ecommerce/image 638.png"

export default function DigitalLeft() {
  return (
    <div className="lg:col-span-2">

      {/* Top Banner */}
      <img src={banner} className="rounded-xl mb-8 w-full" />

      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <img src={digitalIcon} className="w-8" />
        <h1 className="text-2xl font-bold text-white">
         Ecommerce Development
        </h1>
      </div>

      {/* Paragraph */}
      <p className="text-gray-200 leading-7 mb-6  text-lg ">
      From Logicthink Solutions, the best place to find innovative e-commerce solutions, greetings! Merely existing in the ever changing world of online business is insufficient; in order to stay competitive, you need an engaging, effective, and customer-focused e-commerce platform. We at Logicthink Solutions are experts at creating tailored e-commerce solutions that boost your brand and spur on unheard-of growth.
      </p>

      <p className="text-gray-200 leading-7 mb-6 text-lg">
       Information that Enables: Our skilled group of e-commerce developers offers a plethora of knowledge and experience. Skilled in the complexities of internet commerce, we provide customized solutions that support your goals. We can handle everything, from user-friendly interfaces to smooth payment systems. <br/>
Customized for Excel: Since there is no one-size-fits-all solution, our goal is to provide e-commerce solutions that are as distinctive as your company. A unique platform that stands out in the online world is ensured by our development process, which includes understanding your specific requirements, target audience, and market trends. <br/>
Centric Design for Users: First impressions are important in the age of lightning-fast internet. Our approach to e-commerce development centers on designing visually appealing and intuitive user interfaces that draw in customers. Putting the user experience first guarantees that your consumers will have a smooth and delightful shopping experience from start to finish.
      </p>

    

      {/* Two Images */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <img src={leftImg} className="rounded-lg w-full" />
        <img src={rightImg} className="rounded-lg w-full" />
      </div>

      {/* Bottom Text */}
      <p className="text-gray-200 leading-7 text-lg mb-6">
      Important Features of Our Services for E-Commerce Development:
✓ Mobile-Optimized Design: Adopt responsive designs to welcome the mobile age and offer a faultless online buying experience on all devices. <br/>
✓ Safe Gateways for Payment: Provide a selection of dependable and safe payment options to your clients to ensure a smooth and safe transaction procedure.<br/>
✓ Scalability for Growth: Our first concern is making sure you succeed. Our e-commerce platforms are made to grow with your company, easily adding new clients.<br/>
✓ Search Engine-Friendly Design: Boost your online visibility with material that is optimized for search engines and a structure that is Google-friendly.
      </p>
       <p className="text-gray-200 leading-7 text-lg">
   Logicthink Solutions as your e-commerce development partner. We develop experiences that connect with your audience and yield measurable outcomes—we don't just construct websites. Get in touch with us right now, and let's work together to turn your vision of online e-commerce into a successful company! 
      </p>


    </div>
  )
}
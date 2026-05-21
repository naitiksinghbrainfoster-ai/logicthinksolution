import digitalIcon from "../../../assets/img/wordpress/ic_outline-wordpress.png"
import leftImg from "../../../assets/img/wordpress/image 639.png"
import rightImg from "../../../assets/img/wordpress/image 640.png"
import banner from "../../../assets/img/wordpress/image 638.png"

export default function DigitalLeft() {
  return (
    <div className="lg:col-span-2">

      {/* Top Banner */}
      <img src={banner} className="rounded-xl mb-8 w-full" />

      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <img src={digitalIcon} className="w-8" />
        <h1 className="text-2xl font-bold text-white">
         Wordpress Development
        </h1>
      </div>

      {/* Paragraph */}
      <p className="text-gray-200 leading-7 mb-6  text-lg">
        Elevate Your Digital Presence with Logicthink Solutions
Welcome to Logicthink Solutions, your go-to source for cutting-edge online solutions, and a new era of unmatched WordPress development! You've come to the perfect spot if you want to revamp your online presence, optimize functionality, and improve user experience in general.
      </p>

      <p className="text-gray-200 leading-7 mb-6 text-lg">
  Versatility & Customization: At Logicthink Solutions, we recognize the value of a website that is made just for your requirements. Our WordPress development services guarantee a perfect fit for all of your digital goals, regardless of the size of your company.
User-Friendly Interface: Our user-friendly WordPress solutions demonstrate our dedication to accessibility. We want you to be able to easily manage your content without having to know how to code. It ultimately comes down to making technology user-friendly and accessible.
SEO-optimized: Not only will your website appear great, but it will also perform well in search engine results. Our skillful application of SEO best practices guarantees that search engines and prospective customers will take notice of your website
      </p>

        <p className="text-gray-200 leading-7 mb-6 text-lg">
     Our Path to WordPress Development: <br/>
✓ Consultation: Share your vision and goals with us as we start our collaborative adventure. We collaborate closely with you to design a development roadmap that smoothly fits your corporate goals.<br/>
✓ Custom Design: Your brand identity is carried over into your website. Our skilled designers create designs that are both visually appealing and user-driven, effectively connecting with your target audience.<br/>
✓ Responsive Development: Your website must function flawlessly on all displays in a world where mobile devices rule the roost. Our WordPress development ensures that the design is responsive, which improves the user experience across all platforms.<br/>
✓ Testing and Quality Assurance: We strive for excellence. Our process includes extensive testing to guarantee a faultless website that goes above and beyond your expectations.<br/>
✓ Deployment and Support: We strive for excellence. Our process includes extensive testing to guarantee a faultless website that goes above and beyond your expectations.
      </p>

      {/* Two Images */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <img src={leftImg} className="rounded-lg w-full" />
        <img src={rightImg} className="rounded-lg w-full" />
      </div>

      {/* Bottom Text */}
      <p className="text-gray-200 leading-7 text-lg mb-6">
   Three pillars support Logicthink Solutions and serve as the cornerstone of our WordPress development services. We have a track record of empowering businesses with beautiful websites. Our client-focused methodology guarantees not only your contentment but also your active participation throughout the process. Furthermore, we provide an alluring blend of price without sacrificing even the smallest bit of quality. For WordPress development that seamlessly combines price, client focus, and success, go with Logicthink Solutions.
      </p>
       <p className="text-gray-200 leading-7 text-lg">
      Are You Prepared to Change Your Online Image?
Work together with Logicthink Solutions to produce WordPress websites that effortlessly combine functionality and design to reflect your brand's vision. This is where your road to an amazing website starts. Reach out to us now, and together, let's bring your idea to life in a captivating way!
      </p>


    </div>
  )
}
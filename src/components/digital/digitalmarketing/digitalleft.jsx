import digitalIcon from "../../../assets/img/digital/digitalicon.png"
import leftImg from "../../../assets/img/digital/digitalleft.png"
import rightImg from "../../../assets/img/digital/digitalright.png"
import banner from "../../../assets/img/digital/digital_second.png"

export default function DigitalLeft() {
  return (
    <div className="lg:col-span-2">

      {/* Top Banner */}
      <img src={banner} className="rounded-xl mb-8 w-full" />

      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <img src={digitalIcon} className="w-8" />
        <h1 className="text-2xl font-bold text-white">
          Digital Marketing
        </h1>
      </div>

      {/* Paragraph */}
      <p className="text-gray-200 leading-7 mb-6  text-lg">
        The ever-changing internet technologies are forcing organizations small and big ones to seize opportunity in stepping
         up their digital profiles and be smarter in markets. Digital marketing concepts are changing every 
         other day and it is no longer remaining merely as adding online channels to the media mix but are about 
         integrating digital to all facets of marketing. During 2015, Pinterest and Instagram have emerged as 
         visually driven platforms for digital marketers with more clients showing interest in advertising on 
         this platform. At Logicthink Solutions, our endeavor is to offer the best digital marketing practices 
         for our clients.
      </p>

      <p className="text-gray-200 leading-7 mb-6 text-lg">
       We as digital marketers help our clients by offering technology driven facilities and in identifying 
       the potential partners. Our services help in developing and helping implement new growth models. 
       Our SEO and internet marketing services are primarily focused on satisfying the needs of our clients
        by addressing their SEO needs promptly and helping them rank higher on search engine result pages.
      </p>

        <p className="text-gray-200 leading-7 mb-6 text-lg">
       We offer varied packages for digital marketing for our clients. The digital marketing packages are 
       comprehensive which includes social media marketing, PPC campaign, link building and various other 
       strategies required. Our team of digital specialists take further steps after building digital assets
        (such as websites, Face book, Instagram accounts etc). We also trend further in this path by contacting 
        customers through email addresses, phone numbers, contact forms and collecting data from within interactive banners.
      </p>

      {/* Two Images */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <img src={leftImg} className="rounded-lg w-full" />
        <img src={rightImg} className="rounded-lg w-full" />
      </div>

      {/* Bottom Text */}
      <p className="text-gray-200 leading-7 text-lg mb-6">
        We use different social media platforms for the overall campaigns. Therefore, we offer enterprises
         the best social media strategy targeting on these platforms by delivering relevant information 
         through them on regular basis.
      </p>
       <p className="text-gray-200 leading-7 text-lg">
        We are a reputed name in the online industry, offering comprehensive digital marketing packages 
        tailored to meet every client’s unique requirement. Our marketing specialists will guide you
         through all the services we provide, ensuring complete clarity and value. With years of
          expertise and a client-focused approach, we deliver solutions that drive results. Give us a 
          call today to speak with one of our specialists directly.
      </p>


    </div>
  )
}
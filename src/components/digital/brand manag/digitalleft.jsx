import digitalIcon from "../../../assets/img/brandmang/Mask group.png"
import leftImg from "../../../assets/img/brandmang/image 639.png"
import rightImg from "../../../assets/img/brandmang/image 640.png"
import banner from "../../../assets/img/brandmang/image 638 (1).png"

export default function DigitalLeft() {
  return (
    <div className="lg:col-span-2">

      {/* Top Banner */}
      <img src={banner} className="rounded-xl mb-8 w-full" />

      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <img src={digitalIcon} className="w-8" />
        <h1 className="text-2xl font-bold text-white">
          Brand Management
        </h1>
      </div>

      {/* Paragraph */}
      <p className="text-gray-200 leading-7 mb-6  text-lg">
       Brand Management can be regarded to be a broader as well as a strategic activity undertaken by any organization than marketing alone. This is undoubtedly an essential marketing aspect, such that it is termed to be nothing lesser than that of the responsibility of the CEO of any organization.
      </p>

      <p className="text-gray-200 leading-7 mb-6 text-lg">
        We have the necessary resources and expertise to offer our clients with effective tools and sure success. Brand management is indeed important in today’s highly competitive age. At Logicthink Solutions, we offer comprehensive packages for brand management.
      </p>

        <p className="text-gray-200 leading-7 mb-6 text-lg">
      Brand management is undoubtedly an important marketing aspect, which if properly managed, can provide greater yields for the business.
Take a look at the following benefits of the online brand management program we offer: <br/>
1) Online brand management does include trying to instill confidence level within the minds of the existing customers about the quality which is expected by them from the organization’s line of products. <br/>
2) It can definitely enhance sales by having the product compared with that of the other brands, to make properly managed brand that is seen to be more favorable to the potential investors. 
All above mentioned points can be achieved effectively and efficiently by this type of management. You can trust us at Logicthink Solutions to derive the best results within a short span of time.
      </p>

      {/* Two Images */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <img src={leftImg} className="rounded-lg w-full" />
        <img src={rightImg} className="rounded-lg w-full" />
      </div>

      {/* Bottom Text */}
      <p className="text-gray-200 leading-7 text-lg mb-6">
       It could be possible that your organization has come out with several brands that pertains to variety of products. It can make brand management all the more difficult. But consumer confidence can be gained with our assistance, since we are experts in the domain and have an excellent track record to boast brands online.
      </p>
       <p className="text-gray-200 leading-7 text-lg">
        You can hire the services of us for establishing the brand image of your business. Being the best in the industry, we can offer you with specialized services and provide and follow proper procedure to ensure you get the results promised by us. When reputation management is concerned, one useful practice which we will use for helping your business to develop as a brand is to write and publish top quality blogs. It is considered to be a useful strategy to attract the targeted people. The blogs offered by us are quite informative and promote your company in the best possible manner.
      </p>


    </div>
  )
}
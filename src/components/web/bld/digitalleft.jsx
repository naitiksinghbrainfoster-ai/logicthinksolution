import digitalIcon from "../../../assets/img/bld/Mask group.png"
import leftImg from "../../../assets/img/bld/image 639.png"
import rightImg from "../../../assets/img/bld/image 640.png"
import banner from "../../../assets/img/bld/image 638.png"

export default function DigitalLeft() {
  return (
    <div className="lg:col-span-2">

      {/* Top Banner */}
      <img src={banner} className="rounded-xl mb-8 w-full" />

      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <img src={digitalIcon} className="w-8" />
        <h1 className="text-2xl font-bold text-white">
          Branding & Logo Design
        </h1>
      </div>

      {/* Paragraph */}
      <p className="text-gray-200 leading-7 mb-6  text-lg">
       To ensure success of any business, the very first aspect that every entrepreneur is likely to have in mind is to build an identity within the niche market. This is to be done by carrying out different types of branding procedures and promotions from time to time. Irrespective of the volume of the business, be it a newly launched or an existing one and belonging to any domain having a good, meaningful logo is sure to help the business to achieve immense success and enjoy solid branding.
      </p>

      <p className="text-gray-200 leading-7 mb-6 text-lg">
     What every entrepreneur needs to understand is that branding is not an easy task. At the same time, striking the minds of the targeted customers with the right logo can only be achieved by making use of the professionals. Logicthink Solutions is known to offer professional Branding & Logo Design so as to help the clients to make a strong impact on the minds of the customers.
      </p>

        <p className="text-gray-200 leading-7 mb-6 text-lg">
      At Logicthink Solutions, we try to evaluate and understand the type of business that our client has and the targeted customers served. Accordingly, we come up with a logo that best represents the business and its products or services. We know the importance of branding and the role played by the business logo towards meeting this particular aspect. The promotional mode that the entrepreneur is using requires having that corporate trademark, so that it can lend some credibility and making the clients to understand better as to what the business is all about.
      </p>

      {/* Two Images */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <img src={leftImg} className="rounded-lg w-full" />
        <img src={rightImg} className="rounded-lg w-full" />
      </div>

      {/* Bottom Text */}
      <p className="text-gray-200 leading-7 text-lg mb-6">
       The logo design is considered to be an indispensable portion of the branding strategy, something that cannot be done without. Our expert designers not only are involved with graphic designing, also has creative ideas which are effective and functional while branding the business name. <br/>
What we have to provide our clients are:<br/>
1) A good and unique logo.<br/>
2) Branding of the business.<br/>
3) Making the products and services of the business to stand out among the crowd.<br/>
Hiring us is sure to help you to make the most of our services and enjoy creating a wonderful logo and brand for your products and services.
Conclusion: It is necessary for every business to have a good and unique logo which can help the business to brand in a better way. We help to meet this objective.
      </p>
     


    </div>
  )
}
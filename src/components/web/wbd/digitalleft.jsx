import digitalIcon from "../../../assets/img/wbd/Group 4646.png"
import leftImg from "../../../assets/img/wbd/image 639.png"
import rightImg from "../../../assets/img/wbd/image 640.png"
import banner from "../../../assets/img/wbd/image 638.png"

export default function DigitalLeft() {
  return (
    <div className="lg:col-span-2">

      {/* Top Banner */}
      <img src={banner} className="rounded-xl mb-8 w-full" />

      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <img src={digitalIcon} className="w-8" />
        <h1 className="text-2xl font-bold text-white">
          Web Design & Build
        </h1>
      </div>

      {/* Paragraph */}
      <p className="text-gray-200 leading-7 mb-6  text-lg">
      The number of people who have taken to the web for seeking variety of information and for online shopping has increased manifolds, across the globe. Hence, to tap this increasing potential customer base, entrepreneurs from all domains have been trying to market their products over the web by creating websites. But what are not aware about is the fact that there is much more to just having a website. This is where professionals like Logicthink Solutions come into the picture.
      </p>

      <p className="text-gray-200 leading-7 mb-6 text-lg">
       It has become very important for the entrepreneurs to launch websites that are functional on the different types of mobile phones like smartphones and tablets as well as the desktop and laptop devices. But creating different sites containing similar information for different platforms is not only an expensive task to be undertaken, but also equally involves a lot of hassle to maintain them. At Logicthink Solutions, we offer customized solutions to all our clients related to Web Design & Build. We stress the need for creating and launching responsive site designs that is sure to be a hit among the mobile phone users. This way, we ensure that our client’s products and services are able to reach a large audience.
      </p>

        <p className="text-gray-200 leading-7 mb-6 text-lg">
A responsive website page could be viewed on different gadgets and on smartphones. According to the industry experts, the number of mobile phone users seeking information from the web is to increase in the near future beating desktop and laptop computers. This automatically shows the emerging need for responsive site designs and build.
      </p>

      {/* Two Images */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <img src={leftImg} className="rounded-lg w-full" />
        <img src={rightImg} className="rounded-lg w-full" />
      </div>

      {/* Bottom Text */}
      <p className="text-gray-200 leading-7 text-lg mb-6">
       With the mobile phone and making use of the responsive sites, the user can enjoy the following: <br/>
1) Seek information on the move.<br/>
2) Shop from different online shopping on the move.<br/>
3) Transfer payments from banks.<br/>
4) Make payments.<br/>
5) Book their choice of movie, train tickets and hotels, etc.<br/>
Therefore, it be can be noted that responsive websites does play an important part in promoting the business and increasing its sales and revenue.
Hence, as an entrepreneur, you can call us up to discuss your specific needs and requirements and leave the rest to us to come up with a responsive design that would take your business the next level.
Conclusion: Responsive web design is the need of the day, something that simply cannot be ignored by any entrepreneur, especially in today’s age where mobile phone technology rules.
      </p>
   


    </div>
  )
}
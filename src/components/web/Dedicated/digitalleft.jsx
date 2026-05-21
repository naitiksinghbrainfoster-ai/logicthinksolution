import digitalIcon from "../../../assets/img/Dedicated/fluent_window-dev-edit-20-regular.png"
import leftImg from "../../../assets/img/Dedicated/image 639.png"
import rightImg from "../../../assets/img/Dedicated/image 640.png"
import banner from "../../../assets/img/Dedicated/image 638.png"

export default function DigitalLeft() {
  return (
    <div className="lg:col-span-2">

      {/* Top Banner */}
      <img src={banner} className="rounded-xl mb-8 w-full" />

      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <img src={digitalIcon} className="w-8" />
        <h1 className="text-2xl font-bold text-white">
          Dedicated Dev | Designer
        </h1>
      </div>

      {/* Paragraph */}
      <p className="text-gray-200 leading-7 mb-6  text-lg">
       It could be that you are an entrepreneur and is interested to take your online business further. But being a complete novice in the field of web development and lacking in professional knowledge and expertise, you may not get the desired results. It is for this reason, you should trust upon professionals like Logicthink Solutions.
      </p>

      <p className="text-gray-200 leading-7 mb-6 text-lg">
   It is mandatory to hire a dedicated designer/developer having sufficient exposure in the field. This is where we fit perfectly to match your specific needs and requirements with great ease. What you need to understand is that without professional expertise and guidance, you cannot have a successful and efficient website running.
      </p>

        <p className="text-gray-200 leading-7 mb-6 text-lg">
    By hiring us, you can be rest assured that our knowledgeable professionals would understand better your project. Also, they would correspond depending upon it. There are various aspects that need to be kept in mind at the time of developing and designing the site. Our experts are well aware of the specific needs and raise to the occasion to meet all challenges and overcome them at the root stage to provide a site that is fully functional and offers satisfactory and unique user experience.
      </p>

      {/* Two Images */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <img src={leftImg} className="rounded-lg w-full" />
        <img src={rightImg} className="rounded-lg w-full" />
      </div>

      {/* Bottom Text */}
      <p className="text-gray-200 leading-7 text-lg mb-6">
      Why hire Logicthink Solutions? <br/>
1) We are complete professionals.<br/>
2) Experts in the domain, knowledgeable and certified.<br/>
3) We boast of having a huge client base who has provided us with favorable testimonials and recommendations.<br/>
4) We can offer customized and standard options suiting your requirements and budget.<br/>
5) We are cooperative and ensure you are well informed about the progress made by the experts when developing and designing your site.
6) We offer user friendly, cost effective solutions.<br/>
7) The results offered by us are sure to impress you as well help your customers to have a unique experience, compelling them to return back to the site time and again.<br/>
Boasting of such credentials and enjoying receiving favors and recommendations from our past clients and being confident of the work delivered by us, there is sufficient reason for you to avail and enjoy our varied services.
To have that mesmerizing website design, you can hire our reliable and experienced developer and designer who are well versed with the domain.
      </p>


    </div>
  )
}
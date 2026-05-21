import digitalIcon from "../../../assets/img/iphone/icons8_iphone.png"
import leftImg from "../../../assets/img/iphone/image 639.png"
import rightImg from "../../../assets/img/iphone/image 640.png"
import banner from "../../../assets/img/iphone/image 638.png"

export default function DigitalLeft() {
  return (
    <div className="lg:col-span-2">

      {/* Top Banner */}
      <img src={banner} className="rounded-xl mb-8 w-full" />

      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <img src={digitalIcon} className="w-8" />
        <h1 className="text-2xl font-bold text-white">
          IPhone Application
        </h1>
      </div>

      {/* Paragraph */}
      <p className="text-gray-200 leading-7 mb-6  text-lg">
     The Smartphone can be termed to be among the most important discovery to be made in the last decade. Today, millions of people across the globe have their own smartphones, which they are using not only for making calls, but for undertaking variety of purposes. It is undoubtedly an incredible gadget. It has entered the lives of the common man across the globe in such a manner that it has simply become impossible to even imagine living without using it even for a single day. In this particular field, the most prominent discovery is launching of the iPhone by Apple. This phone has been stated to be a cherished device right from the time of its launch and is considered to be more than a gadget.
      </p>

      <p className="text-gray-200 leading-7 mb-6 text-lg">
      This phone is capable of running apps in thousands. As a matter of fact, the numerous Iphone Apps available are said to attract users than the actual device itself. With the demands of the apps increasing, iPhone application development has become a necessity these days. Therefore, to cater to such demands, Logicthink Solutions have been established with an objective to help everyone who wants a customized iPhone application for their business. As an entrepreneur you can trust upon us to get the desired solution. We are specialists in developing iPhoine applications and can meet your specific requirements and demands quickly and effortlessly. We are ready to face all challenges and our expertise is sure to see us through the different issues to come up with an application that you and your end users are likely to appreciate.
      </p>

  

      {/* Two Images */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <img src={leftImg} className="rounded-lg w-full" />
        <img src={rightImg} className="rounded-lg w-full" />
      </div>

      {/* Bottom Text */}
      <p className="text-gray-200 leading-7 text-lg mb-6">
       You can trust us to develop variety of customized applications like: <br/>
1) Shopping cart applications  <br/>
2) Social network applications <br/>
3) Gaming applications <br/>
4) Travel applications <br/>
5) Browser applications <br/>
It has become important to have an application just for everything. Using our applications, you can witness the transformation in your business and witness the increasing number of users, who are sure to appreciate it. If you are for the first time trying to build an application for the iphone for your business, you can contact our customer care executive, who can educate you on your needs and provide the most appropriate solutions. <br/>
Android applications are being used by almost every business to promote their brand of products and services. It is necessary to select a good developer who can offer customized solutions.
      </p>
    </div>
  )
}
import digitalIcon from "../../../assets/img/flash/streamline-freehand-color_multimedia-controls-loop-arrow.png"
import leftImg from "../../../assets/img/flash/image 639.png"
import rightImg from "../../../assets/img/flash/image 640.png"
import banner from "../../../assets/img/flash/image 638.png"

export default function DigitalLeft() {
  return (
    <div className="lg:col-span-2">

      {/* Top Banner */}
      <img src={banner} className="rounded-xl mb-8 w-full" />

      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <img src={digitalIcon} className="w-8" />
        <h1 className="text-2xl font-bold text-white">
          Flash Multimedia
        </h1>
      </div>

      {/* Paragraph */}
      <p className="text-gray-200 leading-7 mb-6  text-lg">
        Hiring Flash Multimedia developers to establish business corporate identity
The market place has become extremely competitive these days, with organizations from all domains striving to have their brand identity established by drawing visitors in huge numbers. The reason for this is because of the need for organizations to survive and to get their corporate identity to be branded. Using the current available technologies, Logicthink Solutions can offer Flash Multimedia services for creating a corporate identity for their clients, given today’s challenging business world of advertising, media and IT.
      </p>

      <p className="text-gray-200 leading-7 mb-6 text-lg">
We offer multimedia development skills that comprise various communication means. We make use of different types of tools like the following:<br/>
1) Graphics <br/>
2) 2D animations<br/>
3) 3D animations<br/>
4) DVD<br/>
5) CD-ROM, etc.<br/>
Our services can be benefited by entrepreneurs different industries like education and entertainment industry including engineering and medicine, etc. We provide all types of services related to the need, nature and size of business.
      </p>

      

      {/* Two Images */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <img src={leftImg} className="rounded-lg w-full" />
        <img src={rightImg} className="rounded-lg w-full" />
      </div>

      {/* Bottom Text */}
      <p className="text-gray-200 leading-7 text-lg mb-6">
     Nowadays, almost every organization promoting its online business makes use of a website having multimedia in it. Variety of web based multimedia solutions are utilized for getting that wow element. We have immense experience and gathered huge expertise in the domain and ensure that our business can put across the message effortlessly and efficiently. As a matter of fact, if your business is an online shopping based one, then you can be rest assured by hiring our services. We make use of flash, animation and graphics for providing your end customers with unique, real and user friendly shopping experience and compel them to come back repeatedly.
      </p>
       <p className="text-gray-200 leading-7 text-lg">
   The professionals hired by us are not only well versed with the knowledge of multimedia and flash, but also tend to update themselves with the changes that take place in the industry. This way, we are confident to meet all your customized requirements, much to your satisfaction. If you think that our services are expensive and beyond your means, then just call our representatives and we assure you to provide you with the most appropriate solutions within your budget! <br/>
Nowadays, this is the age of internet technology and websites having multimedia and flash in it for luring customers. Hiring the right professionals can help meet the desired objectives.
      </p>


    </div>
  )
}
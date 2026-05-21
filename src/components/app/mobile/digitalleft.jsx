import digitalIcon from "../../../assets/img/mobile/streamline-freehand_worldwide-web-phone.png"
import leftImg from "../../../assets/img/mobile/image 639.png"
import rightImg from "../../../assets/img/mobile/image 640.png"
import banner from "../../../assets/img/mobile/image 638.png"

export default function DigitalLeft() {
  return (
    <div className="lg:col-span-2">

      {/* Top Banner */}
      <img src={banner} className="rounded-xl mb-8 w-full" />

      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <img src={digitalIcon} className="w-8" />
        <h1 className="text-2xl font-bold text-white">
          Mobile Web Apps
        </h1>
      </div>

      {/* Paragraph */}
      <p className="text-gray-200 leading-7 mb-6  text-lg">
      Utilize Logicthink Solutions Mobile Web App Magic to Transform User Engagement.
With Logicthink Solutions, transform the online appearance of your brand with our state-of-the-art Mobile Web Apps and step into a world of unmatched digital experiences. Our dynamic and captivating solutions are designed to go above and beyond your expectations in a constantly changing technology environment and revolutionize the way you engage your audience.
      </p>

      <p className="text-gray-200 leading-7 mb-6 text-lg">
     With our mobile web apps, you can unleash the full potential of your brand's online presence. Because of our responsive design concept, take users on a smooth experience across desktop, tablet, and mobile devices. We have programs that work flawlessly on both iOS and Android, which saves time and effort when creating and maintaining them. Our Mobile Web Apps streamline, elevate, and propel your business into the twenty-first century with an intuitive and responsive user interface and quick loading times.   
      </p>

        <p className="text-gray-200 leading-7 mb-6 text-lg">
Since every firm is different, we specialize in designing custom solutions for your particular industry. Leverage the versatility of our Mobile Web Apps solution to effortlessly incorporate an array of features and functionalities that precisely correspond with your business objectives and enthrall your intended audience.
      </p>

      {/* Two Images */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <img src={leftImg} className="rounded-lg w-full" />
        <img src={rightImg} className="rounded-lg w-full" />
      </div>

      {/* Bottom Text */}
      <p className="text-gray-200 leading-7 text-lg mb-6">
   Logicthink Solutions is a strategic move into the future when you choose them for your mobile app needs. Our staff guarantees that your applications are at the forefront of innovation thanks to its deep industry experience. Our mobile web apps follow the principles of user-centered design and prioritize security with multi-layered protection, making them not only aesthetically pleasing but also naturally user-friendly. Even in an industry that is changing quickly, our apps' modular design makes scalability simple. When you work with Logicthink Solutions, you're investing in a scalable, secure, and intuitive solution that will grow with your business, not simply an app.
      </p>
       <p className="text-gray-200 leading-7 text-lg">
      Making Digital Masterpieces for Future Success with Logicthink Solutions:
With Logicthink Solutions, set out on a digital transformation path. Giving brands the resources they need to succeed in the current digital environment is our aim. Our Mobile Web Apps service is dedicated to your brand's ongoing growth and development, going beyond a simple technical fix. Are you prepared to set yourself apart from the competition and improve your online presence with a revolutionary mobile application? With Logicthink Solutions, explore the possibilities. Speak with us right now, and together, we can create a plan for improving the digital path of your company.
      </p>


    </div>
  )
}
import digitalIcon from "../../../assets/img/ipad/pepicons-pencil_tablet.png"
import leftImg from "../../../assets/img/ipad/image 639.png"
import rightImg from "../../../assets/img/ipad/image 640.png"
import banner from "../../../assets/img/ipad/image 638.png"

export default function DigitalLeft() {
  return (
    <div className="lg:col-span-2">

      {/* Top Banner */}
      <img src={banner} className="rounded-xl mb-8 w-full" />

      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <img src={digitalIcon} className="w-8" />
        <h1 className="text-2xl font-bold text-white">
        Tablet Apps | IPAD Apps
        </h1>
      </div>

      {/* Paragraph */}
      <p className="text-gray-200 leading-7 mb-6  text-lg">
       Using Tablet Apps | IPAD Apps increasingly becoming significant for entrepreneurs
The fact is that mobile phones like smartphones and tablets are the most used devices across the globe and its number of users have been increasing at a fast paced, when compared to the desktop and laptop users that is slowing down. Since the advanced and sophisticated mobile phones offer enhanced convenience and web connectivity, it has become important for entrepreneurs to give this device its due respect. With the constant changing technology, organizations which have been adapting itself to these changes are the ones that have been able to survive and succeed while others fail and recede back.
      </p>

      <p className="text-gray-200 leading-7 mb-6 text-lg">
     The app is in short for ‘application’. It is referred as a software which can be run across all mobile devices, be it the iPad, iPhone, tablet or the android phones. These apps are provided to the users against some charges or to be used for free.
      </p>

        <p className="text-gray-200 leading-7 mb-6 text-lg">
       The entrepreneur, irrespective of the geographical location and the size of the business is required to have own application developed exclusively for their business. This way, they can derive more benefits from the apps, which they may have even not imagined before. But to derive the maximum benefits, they are to engage only the specialists in the field like Logicthink Solutions. We have years of experience in creating different types of mobile phone apps. So you can trust in us fully to have a customized app for your business for your targeted niche to use them. The apps created by us are likely to provide you with immense benefits and help your business to grow in leaps and bounds.
      </p>

      {/* Two Images */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <img src={leftImg} className="rounded-lg w-full" />
        <img src={rightImg} className="rounded-lg w-full" />
      </div>

      {/* Bottom Text */}
      <p className="text-gray-200 leading-7 text-lg mb-6">
       With our customized range of apps, you will be able to make things to work together effortlessly. You can have greater ability to <br/>
1) send, receive and upload documents<br/>
2) accept payments while on the move<br/>
3) gather electronic signatures, and much more that can prove to be crucial to your business.<br/>
Contacting us will help you to be educated about our services and how your business and niche customers would be benefited from our development.
It is essential to have customized tablet and iPad app solutions, so that your business and the targeted customers can benefit from it.
      </p>



    </div>
  )
}
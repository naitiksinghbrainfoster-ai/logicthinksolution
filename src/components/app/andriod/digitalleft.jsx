import digitalIcon from "../../../assets/img/andriod/hugeicons_android.png"
import leftImg from "../../../assets/img/andriod/image 639.png"
import rightImg from "../../../assets/img/andriod/image 640.png"
import banner from "../../../assets/img/andriod/image 638.png"

export default function DigitalLeft() {
  return (
    <div className="lg:col-span-2">

      {/* Top Banner */}
      <img src={banner} className="rounded-xl mb-8 w-full" />

      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <img src={digitalIcon} className="w-8" />
        <h1 className="text-2xl font-bold text-white">
          ANDROID APPLICATIONS
        </h1>
      </div>

      {/* Paragraph */}
      <p className="text-gray-200 leading-7 mb-6  text-lg">
   In the last couple of decades, the world has moved ahead very quickly with regards to usage of technology and there is no denying this fact. New findings, items, products, services and inventions are said to have zapped users from their seats and continuing with this streak. Several things have changed as well as got sophisticated with time. Previously, the society and the people in general were functioning and moving at a much slower pace. The current scenario has completely changed and the internet and devices like the desktop and laptop computers, mobile phones like smartphone and tablets have revolutionized business and how people interact with one another.
      </p>

      <p className="text-gray-200 leading-7 mb-6 text-lg">
     Individuals and entrepreneurs alike are offered vast opportunities to indulge in shopping, to monitor and regulate their businesses, to be connected with the beloved ones, irrespective of the geographical locations and be updated on the current trends and news. The internet is being used by the business segment for benefitting and promoting their brand of services and products.
      </p>

        <p className="text-gray-200 leading-7 mb-6 text-lg">
    The internet and the web is fast becoming the best mediums of advertising tools, being accessible to everyone. There are several firms which has been assuming the role of being a liaison for the bigger organizations by having their image managed, to come up with innovative and new launches or news and other essential information.
      </p>

      {/* Two Images */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <img src={leftImg} className="rounded-lg w-full" />
        <img src={rightImg} className="rounded-lg w-full" />
      </div>

      {/* Bottom Text */}
      <p className="text-gray-200 leading-7 text-lg mb-6">
        For making good use of the available technology, it is important for every entrepreneur to seek the services of the experts. At Logicthink Solutions, we boast of having immense experience, expertise and knowledge when it comes to providing Mobile Solutions, suited to our clients’ specific requirements. We help business establishments of all types and sizes to have informative and attractive websites, which is easily accessible by their targeted customers using their mobile phones. Besides this, we also help to find suitable place among social medias in the eyes and minds of the people as well as on tablets and mobiles.
We offer variety of mobile phone related services to our clients which includes: <br/>
1) In-App Mobile browser <br/>
2) One-touch calling <br/>
3) customizable Information forms <br/>
4) Incredible Graphics, etc. <br/>
Going through our official website can help you to find out more about our services.
When it comes to availing mobile solutions, you can rely on us for need.
      </p>


    </div>
  )
}
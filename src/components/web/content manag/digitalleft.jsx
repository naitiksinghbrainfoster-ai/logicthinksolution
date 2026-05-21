import digitalIcon from "../../../assets/img/content manag/Vector.png"
import leftImg from "../../../assets/img/content manag/image 639.png"
import rightImg from "../../../assets/img/content manag/image 640.png"
import banner from "../../../assets/img/content manag/image 638.png"

export default function DigitalLeft() {
  return (
    <div className="lg:col-span-2">

      {/* Top Banner */}
      <img src={banner} className="rounded-xl mb-8 w-full" />

      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <img src={digitalIcon} className="w-8" />
        <h1 className="text-2xl font-bold text-white">
         Content Management
        </h1>
      </div>

      {/* Paragraph */}
      <p className="text-gray-200 leading-7 mb-6  text-lg">
       To develop and manage organizational documents, Enterprise Content Management services are required. These are actually different types of tools that are utilized for the purpose of managing, sorting, saving and sorting contents that can be used in the future. Such tasks are stated to be tough and hence, are better done by the experienced and qualified professionals.
      </p>

      <p className="text-gray-200 leading-7 mb-6 text-lg">
       CMS solutions are better handled by reputed companies like Logicthink Solutions. We have the necessary expertise and experience in managing and handling data for several years and in rendering satisfactory results. We believe in providing quality services and offer value worth the money and ensure that our clients are satisfied and happy with our work.
      </p>

        <p className="text-gray-200 leading-7 mb-6 text-lg">
In a business, documents in millions get processed each day. It includes application forms, receipts, purchase orders, etc. Rather than wasting precious papers on the documents, it is possible to have a website created and allow people to have the forms filled up or simply send receipts over the web. This way, a good amount of natural resource can be saved and help the data management work to become much quicker than the time that is spent by making use of conventional ways. To ensure this, it is necessary to develop an effective and functional database management system, which can help everything to be performed online. This is where, we can get into the act and assist you to manage the data stored within the website and to make use of them when required at a later stage.
      </p>

      {/* Two Images */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <img src={leftImg} className="rounded-lg w-full" />
        <img src={rightImg} className="rounded-lg w-full" />
      </div>

      {/* Bottom Text */}
      <p className="text-gray-200 leading-7 text-lg mb-6">
       Benefits of hiring Logicthink Solutions 
With our Enterprise CMS solutions, all your work is sure to be done online, thereby reducing immensely manual tasks. This way, our clients can easily enjoy deriving the following: <br/>
1) 100% work done over the web.<br/>
2) Quick documentation process.<br/>
3) Elimination of mistakes and errors when entering the forms by the applicants.<br/>
4) Forms submitted online without any geographical constraint or device used.<br/>
5) Cost effective and time saving.<br/>
We can help you by designing an impressive website, where all activities that are related to online database management can be carried out effortlessly.
Content management solutions can really help develop a platform, where everything can be done online and precious time and money saved in the process.
      </p>



    </div>
  )
}
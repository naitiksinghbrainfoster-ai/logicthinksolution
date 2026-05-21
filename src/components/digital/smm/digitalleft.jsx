import digitalIcon from "../../../assets/img/smm/Mask group.png"
import leftImg from "../../../assets/img/smm/image 639.png"
import rightImg from "../../../assets/img/smm/image 640.png"
import banner from "../../../assets/img/smm/image 638.png"

export default function DigitalLeft() {
  return (
    <div className="lg:col-span-2">

      {/* Top Banner */}
      <img src={banner} className="rounded-xl mb-8 w-full" />

      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <img src={digitalIcon} className="w-8" />
        <h1 className="text-2xl font-bold text-white">
          Social Media Marketing
        </h1>
      </div>

      {/* Paragraph */}
      <p className="text-gray-200 leading-7 mb-6  text-lg">
       Technology based communication has become popular among the common people of all ages and across the globe. There have emerged numerous social media platforms that help millions of people to be connected with one another at any point of time. This automatically emphasizes the importance of online communication including the way, the world has been made smaller by it.
      </p>

      <p className="text-gray-200 leading-7 mb-6 text-lg">
     Social media is currently the happening thing in today’s world. There are several platforms like Facebook, Twitter, LinkedIn, etc. that has been boasting of having millions of users logged in at any point of time. It is for this reason, entrepreneurs, both big and small has understood the potentiality of the social media platforms and trying to make good use of it. At Logicthink Solutions , we help you to make good use of the different social media platforms for helping your business to enhance in leaps and bounds. 
      </p>

        <p className="text-gray-200 leading-7 mb-6 text-lg">
       There are different types of strategies that you as an entrepreneur can implement for your online business of which an effective one is social media marketing. It is considered to be a process that promotes your brand of services and products on the different leading social media sites. An effective SMM strategy can help encourage your audience or readers to share the same with others on the social networks. This is where Brainfoster, a leading SMM and online marketing company come into the picture. We have years of experience in this particular domain and assist your business to achieve immense success on the web.
      </p>

      {/* Two Images */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <img src={leftImg} className="rounded-lg w-full" />
        <img src={rightImg} className="rounded-lg w-full" />
      </div>

      {/* Bottom Text */}
      <p className="text-gray-200 leading-7 text-lg mb-6">
        We offer multimedia development skills that comprise various communication means. We make use of different types of tools like the following:
      </p>
       <p className="text-gray-200 leading-7 text-lg">
       1) Helps achieve global fame within short span of time: With social media, you can ensure that your company is able to reach millions of fans and followers. They can become your prospects and also help promote your business. <br/>
2) Promoting products or services: We help your business to become a recognized brand by promoting your site effectively over the web. This way, you can establish your business. <br/>
3) Brings your business closer to prospective clients in thousands without any effort: With Social Media Marketing, you can ensure your business can achieve instant success. We help you to promote to people in millions and without having to make plenty of investments. We also assist you to reach potential clients effortlessly. <br/>
4) Availing useful feedback: By performing marketing on such social sites, you can expect valuable feedback from your targeted customers.
With our expertise and knowledge, we can help promote your business on the social media. Social media is undoubtedly a wonderful tool that can be used for promoting your business effectively and who can understand that better than us.
      </p>


    </div>
  )
}
import digitalIcon from "../../../assets/img/video production/icon-park-outline_video.png"
import leftImg from "../../../assets/img/video production/image 639.png"
import rightImg from "../../../assets/img/video production/image 640.png"
import banner from "../../../assets/img/video production/image 638.png"

export default function DigitalLeft() {
  return (
    <div className="lg:col-span-2">

      {/* Top Banner */}
      <img src={banner} className="rounded-xl mb-8 w-full" />

      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <img src={digitalIcon} className="w-8" />
        <h1 className="text-2xl font-bold text-white">
          Video Production & Animation
        </h1>
      </div>

      {/* Paragraph */}
      <p className="text-gray-200 leading-7 mb-6  text-lg">
      Business Video Production & Animations: Helping to create impressive videos and presentations. It is necessary for the corporate videos and presentations to be impressive so as to create that long term impact on the mind of the viewers. Organizations are required to promote their products and services among the customers and a better way to achieve the desired results is to come up with professional Video Production & Animations. But what one has to understand is the fact that to strike the minds of the viewers, the presentations and videos are to be made creative, crisp and to the point keeping the subject matter intact. It does require an expert like Logicthink Solutions to undertake the task and to help obtain the best possible results and appreciation by everyone.
      </p>

      <p className="text-gray-200 leading-7 mb-6 text-lg">
      We are professionals in the domain and know how to create that magic effect on the viewers with our presentation and videos. We ensure that it has all the elements to enhance its dynamism and engage the viewers thoroughly, without breaking their focus on the subject matter. We also are confident to make the presentation to be impressively created that can prove to be lucrative instead of being seen as another boring article.
      </p>

    

      {/* Two Images */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <img src={leftImg} className="rounded-lg w-full" />
        <img src={rightImg} className="rounded-lg w-full" />
      </div>

      {/* Bottom Text */}
      <p className="text-gray-200 leading-7 text-lg mb-6">
       At Logicthink Solutions, we follow specific guidelines to ensure that the end result obtained is more that satisfactory and lucrative. <br/>
1) The video duration would be short, while the subject matter made engrossing and precise for holding the attention of the viewers.<br/>
2) We make sure that we present a good video for our client’s business that is simple and effective.<br/>
3) We also try to understand our clients’ business, products and services rendered to make sure that the targeted customers can easily get to know the message that is desired to be sent across. <br/>
4) We have the expertise and knowledge to make use of the correct amount of charts and graphs as necessary and not to exceed the limit. It will help the audience to have greater clarity on the subject.<br/>
5) We use the most appropriate theme suited to the business.<br/>
6) All footages and images used are of high definition so that it can stand among the crowd and be eye catching.<br/>
In short, we offer all round services to our clients to enhance their overall experience and satisfaction.
When it comes to creating interesting and creative animations and video productions, there are some essential aspects to be considered. Hiring us can help to derive the best results!
      </p>
 

    </div>
  )
}
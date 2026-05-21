import digitalIcon from "../../../assets/img/onlinerep/Mask group.png"
import leftImg from "../../../assets/img/onlinerep/image 639.png"
import rightImg from "../../../assets/img/onlinerep/image 640.png"
import banner from "../../../assets/img/onlinerep/image 638.png"

export default function DigitalLeft() {
  return (
    <div className="lg:col-span-2">

      {/* Top Banner */}
      <img src={banner} className="rounded-xl mb-8 w-full" />

      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <img src={digitalIcon} className="w-8" />
        <h1 className="text-2xl font-bold text-white">
          Online Reputation
        </h1>
      </div>

      {/* Paragraph */}
      <p className="text-gray-200 leading-7 mb-6  text-lg">
       Manage and Enhance Your Online Reputation with Logicthink Solutions. In the dynamic world of digital marketing, maintaining a positive online reputation is paramount to the success of any business. At Logicthink Solutions, we offer comprehensive Online Reputation Management (ORM) services to safeguard your brand image and foster a positive perception among your target audience.
      </p>

      <p className="text-gray-200 leading-7 mb-6 text-lg">
      Why Choose LogicThink Solutions for Online Reputation Management? <br/>
✓ Analytical and Strategic Monitoring: Strategic monitoring of internet mentions, reviews, and conversations pertaining to your brand is the first step in our ORM services. We are able to obtain important insights about your internet reputation by using sophisticated analytics and analysis.<br/>
✓ Active Enhancement of Reputation: We go above and beyond simply responding to unfavorable comments to improve your internet reputation. Our staff seeks to accentuate your brand's advantages in order to promote a positive online image.<br/>
✓ Personalized Reputation Techniques: Every company is different, and so are its requirements for reputation management. We adjust our tactics to match the goals and values of your business, guaranteeing a unique strategy that connects with your target market.<br/>
✓ Effective issue Management: Our knowledgeable staff is prepared to act decisively in the case of a reputation issue. We put into practice practical crisis management techniques to lessen the effects and rebuild trust in your company.<br/>
✓ Management of Reviews and Feedback: Positive comments and evaluations are very significant resources. We control and magnify good feelings, inspiring happy clients to share their stories and build a solid internet reputation.
      </p>

   

      {/* Two Images */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <img src={leftImg} className="rounded-lg w-full" />
        <img src={rightImg} className="rounded-lg w-full" />
      </div>

      {/* Bottom Text */}
      <p className="text-gray-200 leading-7 text-lg mb-6">
       The benefit of using Logicthink Solutions: <br/>
• Expert Group: To give complete ORM solutions, our team of seasoned specialists brings knowledge in crisis management, public relations, and digital marketing. <br/>
• Tools for Cutting Edges: We keep an eye on internet discussions in real-time using cutting-edge techniques and technologies, which helps us avoid reputational pitfalls.<br/>
• Open and Honest Reporting: Openness is essential. We update you on the state of your internet reputation and the results of our methods through frequent, clear reports.<br/>
At Logicthink Solutions, we recognize the value of having a positive online reputation in the current digital environment. Collaborate with us to strategically improve and safeguard the reputation of your brand. Get in touch with us right now to find out how our online reputation management services may help your company
      </p>
      


    </div>
  )
}
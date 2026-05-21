import digitalIcon from "../../../assets/img/aso/Mask group (1).png"
import leftImg from "../../../assets/img/aso/image 639 (1).png"
import rightImg from "../../../assets/img/aso/image 640 (1).png"
import banner from "../../../assets/img/aso/image 638 (1).png"

export default function DigitalLeft() {
  return (
    <div className="lg:col-span-2">

      {/* Top Banner */}
      <img src={banner} className="rounded-xl mb-8 w-full" />

      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <img src={digitalIcon} className="w-8" />
        <h1 className="text-2xl font-bold text-white">
         App Store Optimization
        </h1>
      </div>

      {/* Paragraph */}
      <p className="text-gray-200 leading-7 mb-6  text-lg">
        App Store Optimization (ASO) is essential to the smooth launch and visibility of your app, and we at Logicthink Solutions are aware of this. Developing a great app is only the first step in a vastly expanded digital market; it's also critical to make sure your intended user base can find and interact with it with ease. Our knowledgeable ASO services are designed to make your app stand out in the crowded app market by increasing exposure and encouraging valuable user interactions.
      </p>

      <p className="text-gray-200 leading-7 mb-6 text-lg">
      Our Proficiency in ASO <br/>
1) Customized Approaches: We create tailored ASO tactics to increase the exposure of your app. We take care of every detail to improve the discoverability of your app, from keyword optimization to captivating descriptions. <br/>
2) Mastery of Keywords: Using our extensive keyword research, we identify the most pertinent and powerful terms for your application. This guarantees that users will find your program when searching, leading to natural and interested downloads. <br/>
3) Captivating Artists: Our staff is skilled at producing captivating images and captivating app trailers that highlight the special features of your app. This efficiently conveys the functionality of your app while also luring in new users. <br/>
4) Management of Ratings and Reviews: We assist you in establishing a favorable app reputation by putting tactics into place to get real reviews and ratings. A great reputation increases the credibility of your app and draws in new users. <br/>
5) Ongoing Optimization: Since ASO is a constant process, we're dedicated to always maximizing the visibility of your app. To guarantee continued success, we track performance indicators, examine user input, and modify our tactics as needed.
      </p>

      

      {/* Two Images */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <img src={leftImg} className="rounded-lg w-full" />
        <img src={rightImg} className="rounded-lg w-full" />
      </div>

      {/* Bottom Text */}
      <p className="text-gray-200 leading-7 text-lg mb-6">
       Logicthink Solutions for ASO: Why Not? <br/>
✓ Track Record of Success: Our outcomes are self-explanatory. Many apps that we have effectively optimized have seen increases in visibility, downloads, and user pleasure.  <br/>
✓ Industry Knowledge: We remain ahead of trends and algorithm updates to keep your app at the forefront thanks to our team of seasoned specialists that are well-versed in the constantly changing app industry.  <br/>
✓ Client-Centered Method: Our top priority is your success. We collaborate closely with you to fully grasp your app's target market, objectives, and distinctive value proposition in order to customize our ASO services.  <br/>
Are you prepared to increase downloads and app visibility? Logicthink Solutions offers excellent App Store Optimization services; collaborate with them. Together, let's turn your app into the newest huge hit!
      </p>
  

    </div>
  )
}
import digitalIcon from "../../../assets/img/gbs/mynaui_brand-slack.png"
import leftImg from "../../../assets/img/gbs/image 639.png"
import rightImg from "../../../assets/img/gbs/image 640.png"
import banner from "../../../assets/img/gbs/image 638.png"

export default function DigitalLeft() {
  return (
    <div className="lg:col-span-2">

      {/* Top Banner */}
      <img src={banner} className="rounded-xl mb-8 w-full" />

      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <img src={digitalIcon} className="w-8" />
        <h1 className="text-2xl font-bold text-white">
         Guest Blogging Services
        </h1>
      </div>

      {/* Paragraph */}
      <p className="text-gray-200 leading-7 mb-6  text-lg">
       Join Logicthink Solutions as we take you on a revolutionary digital journey. Our strategic content solutions go beyond conventional methods, reinventing traditional techniques for unmatched results. Our painstakingly chosen material is crafted for clarity, optimized using state-of-the-art analytics, and guaranteed to drive traffic and maintain audience engagement. Give us the opportunity to nurture the expansion of your web presence by crafting each word so that it deeply connects with your readers and strengthens your brand.
      </p>

      <p className="text-gray-200 leading-7 mb-6 text-lg">
      Unlocking Success: Crucial Advantages for Your Enterprise <br/>
1) Visibility Enhancement: With the help of our content strategies, your business may strategically reach a wider demographic and connect with new people. <br/>
2) Deep Audience Connection: We create material that builds a strong bond with your readers and promotes trust and credibility. <br/>
3) Holistic Brand Presentation: Provide a varied and interesting content landscape by showcasing your brand from multiple angles. <br/>
4) Digital Resonance: Your brand's reach is increased and social media engagement is boosted by our content's cross-platform resonance. <br/>
5) Targeted Traffic Surge: As a result of our strategically placed material being published on multiple channels, your website will see an increase in targeted traffic.
      </p>

   
      {/* Two Images */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <img src={leftImg} className="rounded-lg w-full" />
        <img src={rightImg} className="rounded-lg w-full" />
      </div>

      {/* Bottom Text */}
      <p className="text-gray-200 leading-7 text-lg mb-6">
      Our advanced marketing approach is centered around strategic content creation, which is the process of creating and sharing compelling content on many channels. This innovative strategy expands your digital reach and influence while offering new insights and highlighting the experience of your brand. Relevant, high-quality content builds a stronger bond with your audience and improves your online reputation. This deliberate fusion of exposure and high-quality content is what Logicthink Solutions does best; it brings targeted traffic to your website and fosters steadfast audience devotion. Our content solutions go above and above, using powerful language to increase your website's visibility.
      </p>
       <p className="text-gray-200 leading-7 text-lg">
      Select Logicthink Solutions to systematically build your brand's authority and credibility in addition to enhancing its online visibility. Our areas of expertise include effectively growing your brand network, improving search engine ranking, and directing focused visitors. We at Logicthink Solutions understand how powerfully planned content can enhance your brand's online presence. Our cooperative group of seasoned strategists, content authors, and SEO specialists is committed to providing outstanding content solutions that are specifically designed to boost your business. Come along with us as we reinvent and fortify the online presence of your brand!
      </p>


    </div>
  )
}
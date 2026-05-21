import digitalIcon from "../../../assets/img/seo/Vector (1).png"
import leftImg from "../../../assets/img/seo/image 639 (1).png"
import rightImg from "../../../assets/img/seo/image 640 (1).png"
import banner from "../../../assets/img/seo/image 638.png"

export default function DigitalLeft() {
  return (
    <div className="lg:col-span-2">

      {/* Top Banner */}
      <img src={banner} className="rounded-xl mb-8 w-full" />

      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <img src={digitalIcon} className="w-8" />
        <h1 className="text-2xl font-bold text-white">
          Search Engine Optimization
        </h1>
      </div>

      {/* Paragraph */}
      <p className="text-gray-200 leading-7 mb-6  text-lg">
       Search Engine Optimization or SEO has now emerged as an important internet marketing strategy for online businesses and newly launched ecommerce websites and startups. In simple terms, SEO is the process of improving the website ranking by ensuring higher web traffic in the search engine pages of search engines such as Google, Bing, and Yahoo etc.
      </p>

      <p className="text-gray-200 leading-7 mb-6 text-lg">
      SEO services are in line with the recent SEO trends. We optimize strategies that will not only increase the traffic to your website directly but also increase your business.
SEO as it is seen today evolved all these years into a powerful marketing medium for connecting users or prospective customers/clients to brands and services being offered by vast section of business organizations spread across the globe.  With the complete dedication of our team backed by our immense experience, we will give you the right path to achieve higher success through promotion activities.
      </p>

        <p className="text-gray-200 leading-7 mb-6 text-lg">
    The internet marketing trends are gradually becoming more competitive and evolving at a faster pace than ever before. With the world becoming a global village where everyone is being connected with internet, organizations are looking for expanding their businesses and profit margins through extensive sale and service of their products/services through internet marketing. At Logicthink Solutions, we have replaced the traditional push based marketing with more cost effective inbound marketing strategies and SEO is the right choice for driving targeted audiences as opposed with outbound marketing techniques.
      </p>

      {/* Two Images */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <img src={leftImg} className="rounded-lg w-full" />
        <img src={rightImg} className="rounded-lg w-full" />
      </div>

      {/* Bottom Text */}
      <p className="text-gray-200 leading-7 text-lg mb-6">
        The rising number of ecommerce websites has resulted in the importance of SEO more prominent than ever before. Our team of developers and SEO specialists use social media marketing techniques in boosting the SEO of the site. Over the years, the changes in algorithms by Google have made the art and science of SEO quite complicated and competitive. Mobile optimization is the other SEO trend which we follow that has surpassed the desktop searchers in the coming years.
      </p>
       <p className="text-gray-200 leading-7 text-lg">
     We as SEO service providers duly understand the audience demand and customer intent by helping people coming closer to the brand websites and encouraging them to continue and engage with our clients by becoming their loyal customers. Nobody understands better than us in captivating the audience through our well planned SEO strategies that are helping businesses to succeed at a rapid pace.
      </p>


    </div>
  )
}
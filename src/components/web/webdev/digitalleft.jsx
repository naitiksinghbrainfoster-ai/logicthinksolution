import digitalIcon from "../../../assets/img/webdev/Vector.png"
import leftImg from "../../../assets/img/webdev/image 639.png"
import rightImg from "../../../assets/img/webdev/image 640.png"
import banner from "../../../assets/img/webdev/image 638.png"

export default function DigitalLeft() {
  return (
    <div className="lg:col-span-2">

      {/* Top Banner */}
      <img src={banner} className="rounded-xl mb-8 w-full" />

      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <img src={digitalIcon} className="w-8" />
        <h1 className="text-2xl font-bold text-white">
          Web Development
        </h1>
      </div>

      {/* Paragraph */}
      <p className="text-gray-200 leading-7 mb-6  text-lg">
     The web design according to the experts is considered to be the major strength of a website. Logicthink Solutions is dedicated towards offering business establishments of all sizes and domains with the best quality Web Design & Development services and help them to achieve online success of their business.
      </p>

      <p className="text-gray-200 leading-7 mb-6 text-lg">
    We help to provide our customers with the perfect launching pad to conduct their business over the web by developing and designing website that is suited to the products or services rendered by the organization. We also keep in mind the niche customer when developing and designing the site. Having good proficiency, expertise and knowledge in this domain we can generate any style of sites that meet specific requirements of the business. We have a passion towards coming up with the best solutions and to design, integrate, develop as well as maintain the web applications, thereby helping our clients to move a long way for solving all web related issues in a much professional and organized manner. This way, our clients can ensure that they can reach the targeted mass and get the message about their business loud and clear and to increase sales and revenue.
      </p>

        <p className="text-gray-200 leading-7 mb-6 text-lg">
      Why SEO marketing strategy is to be combined with site design and development?
At Logicthink Solutions, we emphasis on implementing SEO friendly development and design of the sites, so as to beat competition. Since every business has been trying to get the top slot in the leading search engines, without proper SEO, the site would not prove to be useful to reach the desired objective. <br/>
1) SEO offer maximum visibility for the site.  <br/>
2) It is a great way for marketing the business over the web. <br/>
3) User experience is enhanced. <br/>
4) Page load speed is increased. <br/>
5) End user is satisfied with the overall site and its contents.
      </p>

      {/* Two Images */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <img src={leftImg} className="rounded-lg w-full" />
        <img src={rightImg} className="rounded-lg w-full" />
      </div>

      {/* Bottom Text */}
      <p className="text-gray-200 leading-7 text-lg mb-6">
        In short, with SEO friendly sites, the entrepreneur can enjoy deriving better returns on the investments. It is very much important for the website to be SEO friendly for deriving the best results. <br/>
So, we leave no stone unturned to ensure that you as a customer can get the maximum benefits from our services and be satisfied with it.
A SEO friendly site development and design is the need of the day to stay ahead in competition and to make the most from the online business.
      </p>
    


    </div>
  )
}
import digitalIcon from "../../../assets/img/ppc/Mask group.png"
import leftImg from "../../../assets/img/ppc/image 639.png"
import rightImg from "../../../assets/img/ppc/image 640.png"
import banner from "../../../assets/img/ppc/image 638.png"

export default function DigitalLeft() {
  return (
    <div className="lg:col-span-2">

      {/* Top Banner */}
      <img src={banner} className="rounded-xl mb-8 w-full" />

      {/* Heading */}
      <div className="flex items-center gap-3 mb-6">
        <img src={digitalIcon} className="w-8" />
        <h1 className="text-2xl font-bold text-white">
             Pay Per Click
        </h1>
      </div>

      {/* Paragraph */}
      <p className="text-gray-200 leading-7 mb-6  text-lg">
       Pay Per Click or PPC marketing also called the cost per click is one of the popular internet advertising models that has helped many industries and companies. This method has emerged as an important form of search engine media advertising. We at Logicthink Solutions help through PPC in placing bids for their advertisements in search engine’s (mostly Google) sponsored links when internet users make searches on keywords related with their business offerings.
      </p>

      <p className="text-gray-200 leading-7 mb-6 text-lg">
   Many of our clients in varied businesses use PPC marketing as a way of using search engine advertising to generate clicks to their websites which is quite helpful.
We offer a well designed PPC campaign for any business organization that is running smoothly is required to pay a small fee for search engine which is trivial in nature and is worth more to its business that what it pays for the campaign.
      </p>

        <p className="text-gray-200 leading-7 mb-6 text-lg">
     Upon hiring our Pay Per Click services, at Brainfoster we educate you about the existence of different types of PPCs and choose the one that is best fit for your specific business requirements. PPC Flat Rate: Here, rates get fixed per click. Long term contracts would invite lower rates. Fixed rates may differ based upon visibility choice, like how close it gets to the top. Having the company content placed at the top, it adds more chance to promote effective marketing and advertising. PPC Bid Based: Here, a deal is closed for company content to be placed along with the competitors, where user gets to bid or choose like an auction. Price of the ad is quoted by the search engine and space provided to highest bidder.
      </p>

      {/* Two Images */}
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <img src={leftImg} className="rounded-lg w-full" />
        <img src={rightImg} className="rounded-lg w-full" />
      </div>

      {/* Bottom Text */}
      <p className="text-gray-200 leading-7 text-lg mb-6">
 Key word research plays an important role in PPC and successful digital marketers always discover new PPC keyword list in the process of their digital marketing strategies. We as a leading SEO firm makes your online advertising easier by offering our high performance PPC, social advertising campaigns by using latest methodologies like Dynamic Keyword Indentation in the headlines to make the title relevant and attractive to the users.
Overall, our PPC services ensure maximum returns on your investment and help your businesses in achieving online success with latest internet marketing strategies.
      </p>
       <p className="text-gray-200 leading-7 text-lg">
       We offer multimedia development skills that comprise various communication means. We make use of different types of tools like the following:  <br />
1) Growth in customer base - PPC helps in connecting the searchers who are actively looking for products and services being offered or provided like yours and in responding to that needs by providing them with an offer relevant to their search query. <br />
2) Generating leads at lower costs - PPC marketing allows businesses to reach leads and prospects when these prospects are researching or looking to buy certain products or services. As such marketing through PPC is a highly effective way to bring interested visitors to your site. In addition, PPC allows businesses to have the benefits of an algorithmically generated discount for search engines in exchange for making their clients happy.
      </p>


    </div>
  )
}
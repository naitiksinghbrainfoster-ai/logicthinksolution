import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function Policysection() {

  const [openIndex, setOpenIndex] = useState(2);

  const faqData = [
    {
      title: "About Policy",
      content: `
Logic Think Solutions is a foremost and reliable company and we aim to please our clients by satisfying all their needs. But, if our clients have any complaints about the services, they can let us know within 24 hours of getting the report/product/result.

1) Owing to some certain protocols, we simply can’t entertain anyone with payback. We always welcome the feedback of our clients. For us, your feedbacks and complaints are really important and we take immediate actions to fix the problems.

2) We have clear and easy to understand procedures for SEO services and have some certain payment strategy. You are free to make a decision for the subsequent month after the evaluation of reports and improvement.

3) When it comes to design and development, we are responsible for our job. We are not liable for any issue caused by hosting or domain.

4) Although, we strive hard to give you the positive and expected results but owing to nature of SEO trade, any SEO firm including Logic Think Solutions can’t give guarantee about online position /business/profit.
      `,
    },

    {
      title: "Cancellation Policy",
      content: `
Logic Think Solutions endeavor to offer utmost satisfaction and pleasure to our esteemed clients. We have made some transparent and simple cancellation policy keeping in mind client’s convenience.

1) A cancellation request will not be entertained if it is made after 12 hours of your approved.

2) Once the work/project is assigned to team or it is under process, cancellation request cannot be accepted.

3) When it comes to same-day delivery or urgent work, cancellation is not possible.

4) Cancellation is not feasible for seasonal and discount offers.
      `,
    },

    {
      title: "Refund Policy",
      content: `
Apologetic to say but we can’t make any refund but yes, we can adjust your money in our services but only when an application is filed before 12 hours of placing an order.

In case, you are satisfied with the services/products/project/report delivered by us, share your thoughts with us. We will evaluate that and will get back to you with most appropriate solution.
      `,
    },
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#F7F7F7] py-16 md:py-24 px-4 md:px-8">

      <div className="max-w-7xl mx-auto">

        {/* TOP HEADING */}
        <div className="text-center mb-12 md:mb-16">

          <h2 className="text-[40px] md:text-[72px] font-black leading-tight text-[#071C63]">
            Refund Cancellation{" "}
            <span className="text-[#FF4B34]">
              Policy
            </span>
          </h2>

        </div>

        {/* FAQ ITEMS */}
        {faqData.map((item, index) => (

          <div
            key={index}
            className="mb-8 rounded-[18px] overflow-hidden border border-[#E5E7EB] bg-white"
          >

            {/* HEADER */}
            <button
              onClick={() => toggleFaq(index)}
              className={`
                w-full
                flex
                items-center
                justify-between
                px-6
                md:px-10
                py-6
                md:py-8
                text-left
                transition-all
                duration-300
                ${
                  openIndex === index
                    ? "bg-[#FF4B34] text-white"
                    : "bg-[#EEF2FF] text-[#071C63]"
                }
              `}
            >

              <h3 className="text-[24px] md:text-[34px] font-bold">
                {item.title}
              </h3>

              {openIndex === index ? (
                <ChevronUp className="w-7 h-7 md:w-8 md:h-8 flex-shrink-0" />
              ) : (
                <ChevronDown className="w-7 h-7 md:w-8 md:h-8 flex-shrink-0" />
              )}

            </button>

            {/* CONTENT */}
            <div
              className={`
                overflow-hidden
                transition-all
                duration-500
                ${
                  openIndex === index
                    ? "max-h-[1200px] opacity-100"
                    : "max-h-0 opacity-0"
                }
              `}
            >

              <div className="px-6 md:px-10 py-8 md:py-10 bg-white">

                <p className="text-[#5B627C] text-[16px] md:text-[18px] leading-[2] whitespace-pre-line">
                  {item.content}
                </p>

              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

import contactImg from "../../assets/img/contact/download 2.png";

export default function ContactSection() {

  const form = useRef();

  // SUCCESS POPUP
  const [showPopup, setShowPopup] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();

    try {

      // ================= ADMIN EMAIL =================
      await emailjs.sendForm(
        "service_0txuy99",
        "template_wflthel",
        form.current,
        "ArzMKeXYixCSrKI9w"
      );

      // ================= AUTO REPLY =================
      await emailjs.send(
        "service_0txuy99",
        "template_kjzt6z6",
        {
          from_name: form.current.from_name.value,
          from_email: form.current.from_email.value,
        },
        "ArzMKeXYixCSrKI9w"
      );

      // SUCCESS MESSAGE
      setShowPopup(true);

      // RESET FORM
      form.current.reset();

      // HIDE POPUP
      setTimeout(() => {
        setShowPopup(false);
      }, 3000);

    } catch (error) {
      console.log(error);

      alert("Failed to send message.");
    }
  };

  return (
    <section className="bg-[#070B3B] py-20 px-4 md:px-8">

      {/* SUCCESS POPUP */}
      {showPopup && (
        <div className="fixed top-6 right-6 z-50 bg-green-500 text-white px-6 py-4 rounded-xl shadow-2xl">
          Thank You! Your message has been sent successfully.
        </div>
      )}

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-[10px]">

        {/* Left Image */}
        <div className="h-full">
          <img
            src={contactImg}
            alt="Contact"
            className="w-full h-full object-cover min-h-[650px]"
          />
        </div>

        {/* Right Form Box */}
        <div className="bg-[#2C2F54] p-8 md:p-14 flex flex-col justify-center">

          {/* Small Heading */}
          <div className="flex items-center gap-3 mb-5">
            <span className="w-7 h-[2px] bg-[#EAB308]"></span>

            <h5 className="text-[#EAB308] text-lg font-semibold">
              Contact Us
            </h5>
          </div>

          {/* Main Heading */}
          <h2 className="text-white text-4xl md:text-6xl font-bold leading-tight mb-6">
            Tell Us{" "}
            <span
              style={{
                background:
                  "linear-gradient(90deg, #F472B6 0%, #EAB308 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              About
            </span>{" "}
            Your Project
          </h2>

          {/* Description */}
          <p className="text-[#E5E7EB] text-lg leading-10 mb-10 max-w-xl">
            Fill out the form below and our team will get back to
            you within one business day.
          </p>

          {/* Form */}
          <form
            ref={form}
            onSubmit={sendEmail}
            className="space-y-5"
          >

            {/* Name */}
            <input
              type="text"
              name="from_name"
              placeholder="Your Name"
              required
              className="w-full h-16 px-6 rounded-full bg-[#0B0D3D] text-white placeholder:text-gray-400 outline-none border border-transparent focus:border-[#EAB308]"
            />

            {/* Email */}
            <input
              type="email"
              name="from_email"
              placeholder="Email Address"
              required
              className="w-full h-16 px-6 rounded-full bg-[#0B0D3D] text-white placeholder:text-gray-400 outline-none border border-transparent focus:border-[#EAB308]"
            />

            {/* Message */}
            <textarea
              rows="5"
              name="message"
              placeholder="Write Your Message"
              required
              className="w-full px-6 py-5 rounded-[30px] bg-[#0B0D3D] text-white placeholder:text-gray-400 outline-none border border-transparent focus:border-[#EAB308] resize-none"
            ></textarea>

            {/* Button */}
            <button
              type="submit"
              className="mt-3 px-10 py-4 rounded-full text-white font-semibold text-lg transition-all duration-300 hover:scale-[1.02]"
              style={{
                background:
                  "linear-gradient(90deg, #F472B6 0%, #EAB308 100%)",
              }}
            >
              Send Message
            </button>

          </form>
        </div>
      </div>
    </section>
  );
}
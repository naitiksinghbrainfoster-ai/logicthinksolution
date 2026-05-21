import { useState } from "react"
import emailjs from "@emailjs/browser"

import phone from "../../../assets/img/digital/phoneicon.svg"
import mail from "../../../assets/img/digital/mailicon.svg"
import map from "../../../assets/img/digital/mapicon.png"
import searchIcon from "../../../assets/img/digital/keywordsearch.png"

export default function DigitalRight() {

  // ================= FORM STATE =================
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  // ================= SUCCESS POPUP =================
  const [showPopup, setShowPopup] = useState(false)

  // ================= INPUT CHANGE =================
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  // ================= FORM SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault()

    try {

      // ================= MAIL TO ADMIN =================
      await emailjs.send(
        "service_0txuy99", // SERVICE ID
        "template_wflthel", // ADMIN TEMPLATE
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: "lokeshlogicthinksolutions@gmail.com",
        },
        "ArzMKeXYixCSrKI9w" // PUBLIC KEY
      )

      // ================= AUTO REPLY TO USER =================
      await emailjs.send(
        "service_0txuy99", // SAME SERVICE
        "template_kjzt6z6", // AUTO REPLY TEMPLATE
        {
          from_name: formData.name,
          from_email: formData.email,
        },
        "ArzMKeXYixCSrKI9w"
      )

      // ================= SHOW SUCCESS POPUP =================
      setShowPopup(true)

      // ================= CLEAR FORM =================
      setFormData({
        name: "",
        email: "",
        message: "",
      })

      // ================= HIDE POPUP =================
      setTimeout(() => {
        setShowPopup(false)
      }, 3000)

    } catch (error) {
      console.log("EMAIL ERROR:", error)
      alert("Something went wrong")
    }
  }

  return (
    <div className="space-y-8">

      {/* ================= SUCCESS POPUP ================= */}
      {showPopup && (
        <div className="fixed top-6 right-6 z-50 bg-green-500 text-white px-6 py-4 rounded-xl shadow-2xl">
          Thank You! Your message has been sent successfully.
        </div>
      )}

      {/* ================= CONTACT FORM ================= */}
      <div className="bg-[#3E3F66] p-6 rounded-2xl border border-white/30">

        <h3 className="text-white font-semibold mb-4 text-xl">
          Get In Touch
        </h3>

        <form onSubmit={handleSubmit}>

          {/* NAME */}
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Full Name"
            required
            className="w-full mb-3 p-3 rounded bg-gray-200 outline-none text-black"
          />

          {/* EMAIL */}
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address"
            required
            className="w-full mb-3 p-3 rounded bg-gray-200 outline-none text-black"
          />

          {/* MESSAGE */}
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Write Message"
            rows="4"
            required
            className="w-full mb-4 p-3 rounded bg-gray-200 outline-none text-black resize-none"
          />

          {/* BUTTON */}
          <button
            type="submit"
            className="
              bg-gradient-to-r
              from-pink-500
              to-purple-500
              px-6
              py-3
              rounded-full
              text-white
              hover:opacity-90
              transition
            "
          >
            Get Quote
          </button>

        </form>

      </div>


      {/* ================= SEARCH BOX ================= */}
      <div className="bg-[#3E3F66] p-6 rounded-2xl border border-white/30">

        <h3 className="text-white font-semibold mb-4 text-xl">
          Search Here
        </h3>

        <div className="relative">

          <input
            type="search"
            placeholder="Enter Your Keyword"
            className="w-full p-4 rounded bg-gray-200 pr-12 outline-none text-black"
          />

          <img
            src={searchIcon}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-5"
            alt="search"
          />

        </div>

      </div>


      {/* ================= CONTACT INFO ================= */}
      <div className="bg-[#3E3F66] p-6 rounded-2xl border border-white/30">

        <h3 className="text-white font-semibold mb-6 text-xl">
          Contact Info
        </h3>

        {/* PHONE */}
        <a
          href="tel:+919560037075"
          className="flex gap-4 mb-6 hover:opacity-80 transition"
        >
          <img
            src={phone}
            className="w-6 h-6"
            alt="phone"
          />

          <div>
            <p className="text-white font-semibold">
              Contact Phone
            </p>

            <p className="text-gray-300">
              +91-9560037075
            </p>
          </div>
        </a>


        {/* EMAIL */}
        <a
          href="mailto:lokeshlogicthinksolutions@gmail.com"
          className="flex gap-4 mb-6 hover:opacity-80 transition"
        >
          <img
            src={mail}
            className="w-6 h-6"
            alt="mail"
          />

          <div>
            <p className="text-white font-semibold">
              Contact Mail
            </p>

            <p className="text-gray-300 break-all">
              lokeshlogicthinksolutions@gmail.com
            </p>
          </div>
        </a>


        {/* ADDRESS */}
        <a
          href="https://www.google.com/maps/place/LOGICTHINK+SOLUTIONS+PRIVATE+LIMITED/@28.5920511,77.424017,17z/data=!3m1!4b1!4m6!3m5!1s0x390cef31c601d323:0x9183ad7a368c4887!8m2!3d28.5920511!4d77.424017!16s%2Fg%2F11k4l4dk4g?hl=en&entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D"
          target="_blank"
          rel="noopener noreferrer"
          className="flex gap-4 hover:opacity-80 transition"
        >
          <img
            src={map}
            className="w-6 h-6"
            alt="map"
          />

          <div>
            <p className="text-white font-semibold">
              Office Location
            </p>

            <p className="text-gray-300">
              T3-A-1611, NX-One, Greater Noida West, 201301
            </p>
          </div>
        </a>

      </div>

    </div>
  )
}
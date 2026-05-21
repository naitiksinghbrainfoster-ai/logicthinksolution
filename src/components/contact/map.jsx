export default function MapSection() {
  return (
    <section className="bg-[#070B3B] px-4 md:px-8 pb-20">
      <div className="max-w-7xl mx-auto overflow-hidden rounded-[14px]">

        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.257494681469!2d77.424017!3d28.5920511!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cef31c601d323%3A0x9183ad7a368c4887!2sLOGICTHINK%20SOLUTIONS%20PRIVATE%20LIMITED!5e0!3m2!1sen!2sin!4v1778459226214!5m2!1sen!2sin"
          className="w-full h-[450px]"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="LogicThink Solutions Location"
        ></iframe>

      </div>
    </section>
  )
}
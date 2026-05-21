import { motion } from 'framer-motion'

const text = 'Digital Performance Engine'

export default function PerformanceStrip() {
  return (
    <div className="relative w-full -mt-4 z-20">

      {/* STRIP (background first) */}
      <div className="w-full py-10 sm:py-16 bg-[#10123C]" />

      {/* TEXT */}
      <h2
        className="
          absolute left-1/2 top-0 -translate-x-1/2
          
          sm:-translate-y-1/2   /* desktop same */
          translate-y-[20px]   /* mobile stable */

          text-center font-bold uppercase tracking-widest
          
          text-lg sm:text-4xl md:text-5xl lg:text-7xl
          
          text-[#C7CBD6]

          whitespace-normal sm:whitespace-nowrap
          px-4 sm:px-0

          w-full max-w-full   /* overflow fix */

          z-30
        "
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, black 60%, transparent 100%)',
          maskImage:
            'linear-gradient(to bottom, black 60%, transparent 100%)'
        }}
      >
        {text.split('').map((char, index) => (
          <motion.span
            key={index}
            className="inline-block"
            initial={{ opacity: 0, filter: 'blur(8px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            transition={{
              delay: index * 0.08,
              duration: 0.6,
              ease: 'easeOut'
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </h2>

    </div>
  )
}
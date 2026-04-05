import { motion } from 'framer-motion'

export default function ImageDistortion({
  src,
  alt = '',
  className = '',
  placeholder = true,
}) {
  return (
    <motion.div
      className={`relative overflow-hidden rounded-xl group ${className}`}
      whileHover={{ scale: 1.02 }}
      data-cursor="pointer"
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover image-distortion"
          loading="lazy"
        />
      ) : placeholder ? (
        <div className="w-full h-full bg-gradient-to-br from-void-light via-void to-neon/5 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-3 rounded-full border border-neon/20 flex items-center justify-center">
              <svg
                className="w-8 h-8 text-neon/30"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <span className="text-[10px] font-michroma tracking-widest text-white/20">
              VOTRE PHOTO
            </span>
          </div>
        </div>
      ) : null}

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent opacity-60" />

      {/* Glitch lines on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="absolute top-[20%] left-0 right-0 h-px bg-neon/30" />
        <div className="absolute top-[45%] left-0 right-0 h-px bg-neon-purple/20" />
        <div className="absolute top-[70%] left-0 right-0 h-px bg-neon/20" />
      </div>

      {/* Corner accents */}
      <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-neon/30 opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-neon/30 opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  )
}

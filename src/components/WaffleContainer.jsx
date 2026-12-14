import { motion } from 'framer-motion'

export default function WaffleContainer({ variant = 'square', heart = false, small = false, onClick, opening = false }) {
  const pockets = Array.from({ length: heart ? 16 : 16 })
  return (
    <motion.button
      type="button"
      className={`waffle waffle-${variant} ${heart ? 'waffle-heart' : ''} ${small ? 'waffle-small' : ''}`}
      onClick={onClick}
      aria-label="Waffle"
      animate={opening ? { scale: [1, 1.03, 0.92], rotate: [0, -1, 1, 0] } : { y: [0, -7, 0] }}
      transition={opening ? { duration: 0.8 } : { duration: 4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <span className="waffle-shine" />
      <span className="waffle-pocket-grid">
        {pockets.map((_, index) => <span key={index} className="waffle-pocket" />)}
      </span>
    </motion.button>
  )
}

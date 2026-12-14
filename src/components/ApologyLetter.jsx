import { useState } from 'react'
import { motion } from 'framer-motion'
import { messages } from '../config/messages'

export default function ApologyLetter() {
  const [open, setOpen] = useState(false)

  return (
    <div className="letter-wrap">
      <button className={`envelope ${open ? 'open' : ''}`} type="button" onClick={() => setOpen(true)} aria-label="Open apology letter">
        <span className="envelope-back" />
        <motion.span className="letter-preview" animate={open ? { y: -190, zIndex: 5 } : { y: 0 }} transition={{ duration: 0.8 }}>
          <span>For Madam</span>
        </motion.span>
        <span className="envelope-front" />
        <motion.span className="envelope-flap" animate={open ? { rotateX: 180 } : { rotateX: 0 }} transition={{ duration: 0.55 }} />
        <span className="wax-seal">♥</span>
      </button>

      {open && (
        <motion.article className="letter-paper" initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.45 }}>
          <p className="letter-text">{messages.letter}</p>
        </motion.article>
      )}
    </div>
  )
}

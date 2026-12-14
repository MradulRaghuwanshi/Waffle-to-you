import { motion } from 'framer-motion'
import WaffleContainer from './WaffleContainer'
import { messages } from '../config/messages'

export default function FinalScreen({ onReplay }) {
  return (
    <motion.div className="final-layout" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="confetti" aria-hidden="true">{Array.from({ length: 24 }).map((_, i) => <span key={i} style={{ '--i': i }} />)}</div>
      <WaffleContainer heart small />
      <p className="final-copy">{messages.final}</p>
      <h2>Take care, Madam.<br /><em>Keep smiling.</em></h2>
      <p className="signature">— Mradul</p>
      <div className="final-actions">
        <button className="primary-button" type="button" onClick={onReplay}>Replay the surprise</button>
        <button className="secondary-button" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Finish</button>
      </div>
    </motion.div>
  )
}

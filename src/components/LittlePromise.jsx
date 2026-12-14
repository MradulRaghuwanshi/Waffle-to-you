import { motion } from 'framer-motion'
import { messages } from '../config/messages'

export default function LittlePromise() {
  return (
    <div className="promise-layout">
      <div className="cafe-illustration" aria-label="A warm cup of coffee beside a waffle">
        <div className="coffee-cup"><span className="steam steam-one">~</span><span className="steam steam-two">~</span><span className="coffee-liquid" /></div>
        <div className="cafe-waffle"><span>♧</span></div>
      </div>
      <motion.article className="promise-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
        <p>{messages.promise}</p>
      </motion.article>
    </div>
  )
}

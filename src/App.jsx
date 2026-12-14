import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, EyeOff } from 'lucide-react'
import AnimatedBackground from './components/AnimatedBackground'
import WaffleContainer from './components/WaffleContainer'
import ProgressIndicator from './components/ProgressIndicator'
import SoundToggle from './components/SoundToggle'
import GiftVoucher from './components/GiftVoucher'
import ApologyLetter from './components/ApologyLetter'
import LittlePromise from './components/LittlePromise'
import FinalScreen from './components/FinalScreen'
import { messages } from './config/messages'

const chapters = ['Opening', 'Waffle', 'Apology', 'Promise', 'Final']

function App() {
  const [chapter, setChapter] = useState(0)
  const [opening, setOpening] = useState(false)
  const [giftOpen, setGiftOpen] = useState(false)
  const [giftAttempts, setGiftAttempts] = useState(0)
  const [muted, setMuted] = useState(false)
  const [skipMotion, setSkipMotion] = useState(false)
  const audioRef = useRef(null)

  const next = () => {
    setChapter((current) => Math.min(current + 1, chapters.length - 1))
  }

  const openSurprise = () => {
    setOpening(true)
    window.setTimeout(() => setChapter(1), skipMotion ? 100 : 850)
  }

  const replay = () => {
    setOpening(false)
    setGiftOpen(false)
    setGiftAttempts(0)
    setChapter(0)
  }

  const handleUserInteraction = useCallback(() => {
    if (muted || !audioRef.current) return
    audioRef.current.volume = 0.35
    audioRef.current.play().catch((error) => {
      console.warn('Error playing audio:', error)
    })
  }, [muted])

  useEffect(() => {
    const unlockMusic = () => {
      if (!muted) {
        handleUserInteraction()
      }
      window.removeEventListener('pointerdown', unlockMusic)
      window.removeEventListener('keydown', unlockMusic)
    }

    window.addEventListener('pointerdown', unlockMusic, { once: true })
    window.addEventListener('keydown', unlockMusic, { once: true })

    return () => {
      window.removeEventListener('pointerdown', unlockMusic)
      window.removeEventListener('keydown', unlockMusic)
    }
  }, [muted, handleUserInteraction])

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && !muted && audioRef.current) {
        audioRef.current.volume = 0.35
        audioRef.current.play().catch((error) => {
          console.warn('Error resuming audio:', error)
        })
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [audioRef, muted])

  return (
    <main className={`site-shell ${skipMotion ? 'reduced-motion' : ''}`} onClick={handleUserInteraction}>
      <AnimatedBackground dense={chapter > 2} />
      <header className="top-controls">
        <button className="icon-button skip-button" type="button" onClick={() => setSkipMotion((value) => !value)} aria-label="Toggle reduced motion">
          <EyeOff size={17} />
          <span>{skipMotion ? 'Motion on' : 'Skip motion'}</span>
        </button>
        <SoundToggle muted={muted} onToggle={() => {
          setMuted((current) => {
            const nextMuted = !current
            if (nextMuted) {
              if (audioRef.current) {
                audioRef.current.pause()
                audioRef.current.currentTime = 0
              }
            } else {
              handleUserInteraction()
            }
            return nextMuted
          })
        }} />
      </header>
      <ProgressIndicator chapter={chapter} total={chapters.length} />

      <AnimatePresence mode="wait">
        {chapter === 0 && (
          <motion.section key="opening" className="chapter opening-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.04 }}>
            <div className="opening-copy">
              <p className="eyebrow">{messages.opening.eyebrow}</p>
              <h1>{messages.opening.title}</h1>
              <p className="subtitle">{messages.opening.subtitle}</p>
            </div>
            <WaffleContainer onClick={openSurprise} opening={opening} />
            <div className="dedication">
              <p><span>To</span><strong>Ananya</strong></p>
            </div>
            <button className="primary-button opening-button" type="button" onClick={openSurprise}>Tap to open your surprise <ArrowRight size={17} /></button>
          </motion.section>
        )}

        {chapter === 1 && (
          <motion.section key="apology" className="chapter apology-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <p className="eyebrow">CHAPTER ONE</p>
            <h2>A little <em>apology</em></h2>
            <ApologyLetter />
            <button className="text-button next-button" type="button" onClick={next}>The waffle surprise <ArrowRight size={15} /></button>
          </motion.section>
        )}

        {chapter === 2 && (
          <motion.section key="waffle" className="chapter split-layout" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <div className="chapter-number">02</div>
            <div className="waffle-side">
              <WaffleContainer variant="chocolate" />
            </div>
            <motion.article className="chapter-card waffle-copy" initial={{ opacity: 0, x: 25 }} animate={{ opacity: 1, x: 0 }}>
              <p className="eyebrow">CHAPTER TWO</p>
              <h2>Someone likes<br /><em>waffles.</em></h2>
              <p>{messages.waffle}</p>
              {!giftOpen && (
                <button
                  className="primary-button dodging-gift-button"
                  type="button"
                  onPointerEnter={() => {
                    if (giftAttempts < 3) setGiftAttempts((attempt) => attempt + 1)
                  }}
                  onClick={() => {
                    if (giftAttempts < 3) {
                      setGiftAttempts((attempt) => attempt + 1)
                      return
                    }
                    setGiftOpen(true)
                  }}
                  style={{
                    transform: giftAttempts < 3
                      ? `translate(${[0, 42, -38, 24][giftAttempts]}px, ${[0, -8, 7, -4][giftAttempts]}px)`
                      : 'translate(0, 0)',
                  }}
                >
                  {giftAttempts < 3
                    ? ['Open your waffle surprise', 'Hmm… try again?', 'Almost caught it!', 'One more try 😌'][giftAttempts]
                    : 'Okay, caught you!'}
                </button>
              )}
              <AnimatePresence>{giftOpen && <motion.div initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}><GiftVoucher /></motion.div>}</AnimatePresence>
              <button className="text-button next-button" type="button" onClick={next}>Continue to the promise <ArrowRight size={15} /></button>
            </motion.article>
          </motion.section>
        )}

        {chapter === 3 && (
          <motion.section key="promise" className="chapter promise-screen" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="eyebrow">CHAPTER THREE</p>
            <h2>A little <em>promise</em></h2>
            <LittlePromise />
            <button className="text-button next-button" type="button" onClick={next}>One last thing <ArrowRight size={15} /></button>
          </motion.section>
        )}

        {chapter === 4 && (
          <motion.section key="final" className="chapter final-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <FinalScreen onReplay={replay} />
          </motion.section>
        )}
      </AnimatePresence>
      <audio ref={audioRef} src="/Guzarish.mp3" loop preload="auto" />
    </main>
  )
}

export default App

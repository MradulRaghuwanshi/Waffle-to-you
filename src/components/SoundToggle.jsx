import { Volume2, VolumeX } from 'lucide-react'

export default function SoundToggle({ muted, onToggle }) {
  return (
    <button className="icon-button sound-toggle" type="button" onClick={onToggle} aria-label={muted ? 'Turn sound on' : 'Mute sound'}>
      {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
    </button>
  )
}

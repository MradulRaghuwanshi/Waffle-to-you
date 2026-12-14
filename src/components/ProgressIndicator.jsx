export default function ProgressIndicator({ chapter, total }) {
  return (
    <nav className="progress-indicator" aria-label="Surprise progress">
      {Array.from({ length: total }).map((_, index) => (
        <span key={index} className={index === chapter ? 'active' : index < chapter ? 'done' : ''} />
      ))}
    </nav>
  )
}

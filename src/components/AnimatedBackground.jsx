export default function AnimatedBackground({ dense = false }) {
  const pieces = Array.from({ length: dense ? 18 : 10 })
  return (
    <div className="decorative-background" aria-hidden="true">
      {pieces.map((_, index) => (
        <span
          key={index}
          className={`floating-piece piece-${index % 4}`}
          style={{ '--left': `${(index * 37) % 96}%`, '--delay': `${(index % 7) * -0.8}s`, '--size': `${18 + (index % 3) * 8}px` }}
        />
      ))}
    </div>
  )
}

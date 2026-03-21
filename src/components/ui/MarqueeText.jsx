function MarqueeText({ text }) {
  const items = Array.from({ length: 6 }, (_, index) => (
    <span key={`${text}-${index}`}>{text}</span>
  ))

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">{items}</div>
    </div>
  )
}

export default MarqueeText

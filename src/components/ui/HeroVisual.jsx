import DecorativeBadge from './DecorativeBadge'

function HeroVisual({ badge, stats }) {
  return (
    <div className="hero-visual reveal">
      <div className="hero-visual__ring hero-visual__ring--large" aria-hidden="true" />
      <div className="hero-visual__ring hero-visual__ring--small" aria-hidden="true" />
      <div className="hero-visual__blob" aria-hidden="true" />
      <div className="hero-visual__shape hero-visual__shape--square" aria-hidden="true" />
      <div className="hero-visual__shape hero-visual__shape--capsule" aria-hidden="true" />
      <div className="hero-visual__dotted hero-visual__dotted--top" aria-hidden="true" />
      <div className="hero-visual__dotted hero-visual__dotted--bottom" aria-hidden="true" />
      <div className="hero-visual__frame" aria-hidden="true">
        <div className="hero-visual__frame-screen">
          <div className="hero-visual__ui hero-visual__ui--large" />
          <div className="hero-visual__ui hero-visual__ui--medium" />
          <div className="hero-visual__ui hero-visual__ui--small" />
        </div>
      </div>
      <div className="hero-visual__card hero-visual__card--top" aria-hidden="true">
        <span className="hero-visual__card-kicker">Featured</span>
        <strong>Launch Identity</strong>
      </div>
      <div className="hero-visual__card hero-visual__card--side" aria-hidden="true">
        <span className="hero-visual__card-kicker">System</span>
        <strong>Graphic blocks + motion cues</strong>
      </div>
      <div className="hero-visual__card hero-visual__card--bottom" aria-hidden="true">
        <span className="hero-visual__mini-grid" />
        <strong>Motion-ready UI kit</strong>
      </div>
      <div className="hero-visual__arrow" aria-hidden="true">
        <span />
      </div>
      <div className="hero-visual__arrow hero-visual__arrow--right" aria-hidden="true">
        <span />
      </div>
      <DecorativeBadge className="hero-visual__badge">{badge}</DecorativeBadge>
      <DecorativeBadge className="hero-visual__badge hero-visual__badge--alt">
        Fresh
      </DecorativeBadge>
      <div className="hero-visual__stats" aria-label="Studio highlights">
        {stats.map((item) => (
          <div className="hero-visual__stat" key={item.label}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
      <div className="hero-visual__type" aria-hidden="true">
        PLAY
      </div>
    </div>
  )
}

export default HeroVisual

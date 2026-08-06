export default function Background() {
  return <div className="background" aria-hidden="true">
    <div className="deep-orbit">
      <span className="deep-ring deep-ring-one"/><span className="deep-ring deep-ring-two"/><span className="deep-ring deep-ring-three"/>
      <i className="space-body planet-cyan"/><i className="space-body planet-gold"/><i className="space-body planet-violet"/>
      <b className="orbit-comet comet-one"/><b className="orbit-comet comet-two"/>
    </div>
    <div className="aurora aurora-one"/><div className="aurora aurora-two"/><div className="orb orb-one"/><div className="orb orb-two"/><div className="light-streak streak-one"/><div className="light-streak streak-two"/><div className="grid"/><div className="stars">{Array.from({ length: 64 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, top: `${(i * 61) % 100}%`, animationDelay: `${i * -0.31}s` }}/>)}</div>
  </div>
}

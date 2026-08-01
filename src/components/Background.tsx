export default function Background() {
  return <div className="background" aria-hidden="true"><div className="aurora aurora-one"/><div className="aurora aurora-two"/><div className="orb orb-one"/><div className="orb orb-two"/><div className="light-streak streak-one"/><div className="light-streak streak-two"/><div className="grid"/><div className="stars">{Array.from({ length: 42 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, top: `${(i * 61) % 100}%`, animationDelay: `${i * -0.31}s` }}/>)}</div></div>
}

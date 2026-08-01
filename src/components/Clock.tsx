import { clockTime } from '../utils/date'
export default function Clock({ now }: { now: Date }) { return <span className="clock"><i className="live-dot"/> {clockTime(now)}</span> }

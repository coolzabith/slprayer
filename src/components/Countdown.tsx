import { remaining } from '../utils/prayer'
export default function Countdown({ target, now }: { target: Date; now: Date }) { return <div className="countdown"><span>TIME REMAINING</span><strong>{remaining(target, now)}</strong><small>until next prayer</small></div> }

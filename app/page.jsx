import Link from 'next/link';
import { FeatureCard } from './components';

export default function Home() {
  return (
    <>
      <div className="hero">
        <div>
          <h1>Give one task your next 25 minutes.</h1>
          <p>Interval is a focus timer that pairs a block of work with a short break.</p>
          <Link className="button" href="/session/">See a sample session</Link>
        </div>
        <div className="dial" aria-label="25 minutes"><span>25:00</span><small>Focus</small></div>
      </div>
      <FeatureCard title="Start with a clear goal">
        Write down one thing you want to finish before the timer rings.
      </FeatureCard>
    </>
  );
}

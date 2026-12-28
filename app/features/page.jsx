import { FeatureCard } from '../components';

export default function Features() {
  return (
    <>
      <h1>Features</h1>
      <FeatureCard title="Flexible intervals">Choose a focus period that fits the task and set a break length.</FeatureCard>
      <FeatureCard title="Quiet reminders">A single chime marks the end of each interval.</FeatureCard>
      <FeatureCard title="Session notes">Keep a short record of what you finished and where to pick up next.</FeatureCard>
    </>
  );
}

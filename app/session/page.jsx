import { FeatureCard } from '../components';

export default function Session() {
  return (
    <>
      <h1>A 30-minute writing session</h1>
      <FeatureCard title="09:00 — Draft the opening">Spend 25 minutes writing the first paragraph of your article.</FeatureCard>
      <FeatureCard title="09:25 — Take a break">Step away from the screen for five minutes.</FeatureCard>
      <FeatureCard title="09:30 — Leave a note">Write down the next idea you want to develop.</FeatureCard>
    </>
  );
}

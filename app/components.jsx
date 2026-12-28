import React from 'react';
import Link from 'next/link';

export function Navigation() {
  return (
    <nav aria-label="Main">
      <Link href="/" className="brand">Interval</Link>
      <Link href="/features/">Features</Link>
      <Link href="/session/">Sample session</Link>
    </nav>
  );
}

export function FeatureCard({ title, children }) {
  return <article><h2>{title}</h2><p>{children}</p></article>;
}

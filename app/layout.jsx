import { Navigation } from './components';
import './style.css';

export const metadata = {
  title: 'Interval — Focus timer',
  description: 'Plan a quiet stretch of work and a short break with Interval.',
};

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body><Navigation /><main>{children}</main></body>
    </html>
  );
}

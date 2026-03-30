import type { Metadata } from 'next';

import Stopwatch from '@/components/stopwatch/Stopwatch';

export const metadata: Metadata = {
  title: 'Stopwatch',
  description: 'A precise stopwatch application with lap tracking and analog clock display.',
};

const Home = () => {
  return (
    <section className="flex flex-col items-center gap-6 py-8">
      <h1 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
        Stopwatch
      </h1>
      <Stopwatch />
    </section>
  );
};

export default Home;

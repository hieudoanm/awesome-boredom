import type { Metadata } from 'next';
import Link from 'next/link';
import {
  PiArrowRight,
  PiBookOpen,
  PiGithubLogo,
  PiListChecks,
} from 'react-icons/pi';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const GITHUB = 'https://github.com/hieudoanm/awesome-boredom';

const HomePage = () => (
  <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 py-16">
    <h1 className="text-base-content m-0 text-4xl font-bold tracking-tight">
      Awesome Boredom
    </h1>
    <p className="text-base-content/70 mt-4 max-w-2xl text-lg leading-relaxed">
      A curated list of things you can do when you are bored — plus the science
      of what boredom actually is.
    </p>

    <div className="mt-10 grid gap-4 sm:grid-cols-2">
      <a
        href={`${GITHUB}#readme`}
        target="_blank"
        rel="noreferrer"
        className="border-base-300 bg-base-100 rounded-box hover:border-primary block border p-5 no-underline transition-colors">
        <PiListChecks className="text-primary h-7 w-7" />
        <h2 className="text-base-content m-0 mt-3 text-lg font-semibold">
          The list
        </h2>
        <p className="text-base-content/60 m-0 mt-1 text-sm">
          Ninety things to do when bored — create, learn, move, organize,
          connect, and practice doing nothing.
        </p>
      </a>
      <Link
        href="/blog/boredom-systematic-review"
        className="border-base-300 bg-base-100 rounded-box hover:border-primary block border p-5 no-underline transition-colors">
        <PiBookOpen className="text-primary h-7 w-7" />
        <h2 className="text-base-content m-0 mt-3 text-lg font-semibold">
          The science
        </h2>
        <p className="text-base-content/60 m-0 mt-1 text-sm">
          A systematic review of four decades of boredom research — attention,
          meaning, measurement, and open questions.
        </p>
      </Link>
    </div>

    <div className="mt-10 flex items-center gap-4">
      <Link href="/blog" className="btn btn-primary btn-sm gap-1.5">
        Blog <PiArrowRight className="h-4 w-4" />
      </Link>
      <a
        href={GITHUB}
        target="_blank"
        rel="noreferrer"
        className="btn btn-ghost btn-sm gap-1.5">
        <PiGithubLogo className="h-4 w-4" /> GitHub
      </a>
    </div>
  </main>
);

export default HomePage;

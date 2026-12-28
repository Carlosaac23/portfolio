import Image from 'next/image';

import Links from '@/components/links';
import Repos from '@/components/repos';
import { projects } from '@/data/projects';

import profilePhoto from './icon.png';

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-16 text-left">
      <header className="flex items-center gap-3">
        <Image className="shrink-0" src={profilePhoto} width={40} height={40} alt="" />
        <div>
          <h1 className="text-3xl leading-tight text-balance md:text-4xl md:tracking-[-0.015em]">
            Carlos Acosta
          </h1>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">Backend Developer</p>
        </div>
      </header>
      <p className="mt-4 text-base leading-[1.65] tracking-[0.01em] text-pretty md:max-w-[54ch] md:text-lg md:leading-relaxed md:tracking-normal">
        I build APIs and developer tools. I&apos;m a self-taught developer based in Colombia,
        studying systems engineering with a growing focus on AI.
      </p>

      <Links />

      <Repos projects={projects} />
    </main>
  );
}

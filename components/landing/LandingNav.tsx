'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { cn } from '@/lib/utils/formatters';

export function LandingNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={cn('fixed inset-x-0 top-0 z-40 transition', scrolled && 'border-b border-[var(--border-subtle)] bg-[var(--surface)]/80 backdrop-blur')}>
      <div className="mx-auto flex h-16 max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-[linear-gradient(135deg,#4f8ef7_0%,#7c5ef4_100%)]">
            <Sparkles className="h-5 w-5" />
          </span>
          StartupLens AI
        </Link>
        <nav className="mx-auto hidden items-center gap-8 text-sm text-[var(--text-secondary)] md:flex">
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#how" className="hover:text-white">How It Works</a>
          <a href="#pricing" className="hover:text-white">Pricing</a>
        </nav>
        <ButtonLink href="/signup" className="h-10">Start Free</ButtonLink>
      </div>
    </header>
  );
}

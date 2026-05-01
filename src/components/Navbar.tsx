
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { User, LayoutDashboard, Briefcase, Mail } from 'lucide-react';
import { usePathname } from 'next/navigation';

export function Navbar() {
  const pathname = usePathname();
  const isDashboard = pathname.startsWith('/dashboard');

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-headline font-bold">É</span>
          </div>
          <span className="text-xl font-headline font-bold text-primary">ÉliteProfil</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link href="/#projects" className="text-sm font-medium hover:text-primary transition-colors">Projects</Link>
          <Link href="/#experience" className="text-sm font-medium hover:text-primary transition-colors">Experience</Link>
          <Link href="/#contact" className="text-sm font-medium hover:text-primary transition-colors">Contact</Link>
        </div>

        <div className="flex items-center gap-3">
          {isDashboard ? (
             <Button asChild variant="outline" size="sm">
               <Link href="/">
                 <User className="w-4 h-4 mr-2" />
                 View Public
               </Link>
             </Button>
          ) : (
            <Button asChild variant="primary" size="sm">
              <Link href="/dashboard">
                <LayoutDashboard className="w-4 h-4 mr-2" />
                Dashboard
              </Link>
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}

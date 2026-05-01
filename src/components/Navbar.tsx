
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { User, LayoutDashboard, Briefcase, Lock } from 'lucide-react';
import { usePathname } from 'next/navigation';

export function Navbar() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="text-primary-foreground font-headline font-bold">K</span>
          </div>
          <span className="text-xl font-headline font-bold text-primary tracking-tight">Kasongo<span className="text-slate-900">Tech</span></span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/#services" className="text-sm font-medium hover:text-primary transition-colors">Services</Link>
          <Link href="/#projects" className="text-sm font-medium hover:text-primary transition-colors">Réalisations</Link>
          <Link href="/#contact" className="text-sm font-medium hover:text-primary transition-colors">Contact</Link>
        </div>

        <div className="flex items-center gap-3">
          {isAdmin ? (
             <Button asChild variant="outline" size="sm" className="rounded-full">
               <Link href="/">
                 <User className="w-4 h-4 mr-2" />
                 Voir Public
               </Link>
             </Button>
          ) : (
            <Button asChild size="sm" className="rounded-full px-5">
              <Link href="/login">
                <Lock className="w-4 h-4 mr-2" />
                Admin
              </Link>
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}

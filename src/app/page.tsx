'use client';

import { usePortfolio } from '@/lib/store';
import { Navbar } from '@/components/Navbar';
import { InquiryForm } from '@/components/portfolio/InquiryForm';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Code, Briefcase, User as UserIcon, Github, Linkedin, ExternalLink, Mail, Phone } from 'lucide-react';
import Image from 'next/image';

export default function HomePage() {
  const { data } = usePortfolio();

  if (!data) {
    return (
      <div className="min-h-screen bg-background p-8">
        <Skeleton className="h-16 w-full mb-8" />
        <Skeleton className="h-64 w-full mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Skeleton className="h-48" />
          <Skeleton className="h-48" />
          <Skeleton className="h-48" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-primary/5 rounded-bl-full" />
        <div className="container mx-auto px-4 flex flex-col items-center text-center">
          <div className="mb-6 relative w-32 h-32 rounded-full overflow-hidden border-4 border-primary/20 shadow-xl">
            <Image 
              src="https://picsum.photos/seed/105/400/400" 
              alt={data.name} 
              fill 
              className="object-cover"
              data-ai-hint="professional portrait"
            />
          </div>
          <h1 className="text-5xl md:text-7xl font-headline font-bold mb-4 text-primary">
            {data.name}
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl font-light">
            {data.tagline}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {data.skills.map((skill) => (
              <Badge key={skill} variant="secondary" className="px-3 py-1 text-sm bg-accent/10 text-accent hover:bg-accent/20 transition-colors border-none">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="flex items-center gap-3 mb-6">
            <UserIcon className="text-primary w-6 h-6" />
            <h2 className="text-3xl font-headline font-bold">À Propos</h2>
          </div>
          <p className="text-lg leading-relaxed text-muted-foreground">
            {data.bio}
          </p>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 container mx-auto px-4">
        <div className="flex items-center gap-3 mb-12">
          <Code className="text-primary w-6 h-6" />
          <h2 className="text-3xl font-headline font-bold">Projets Phares</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.projects.map((project) => (
            <Card key={project.id} className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300">
              <div className="relative h-48 w-full">
                <Image 
                  src={project.imageUrl} 
                  alt={project.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  data-ai-hint="project screenshot"
                />
              </div>
              <CardContent className="p-6">
                <div className="text-xs font-bold text-accent uppercase tracking-wider mb-2">{project.category}</div>
                <h3 className="text-xl font-headline font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.skills.map(s => <span key={s} className="text-[10px] bg-muted px-2 py-0.5 rounded text-muted-foreground">{s}</span>)}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-primary/5">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex items-center gap-3 mb-12">
            <Briefcase className="text-primary w-6 h-6" />
            <h2 className="text-3xl font-headline font-bold">Expérience Professionnelle</h2>
          </div>
          <div className="space-y-12">
            {data.experiences.map((exp) => (
              <div key={exp.id} className="relative pl-8 border-l-2 border-primary/20">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary" />
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                  <h3 className="text-xl font-bold">{exp.role}</h3>
                  <span className="text-sm font-medium text-primary px-3 py-1 bg-primary/10 rounded-full">{exp.duration}</span>
                </div>
                <div className="text-lg text-accent font-medium mb-3">{exp.company}</div>
                <p className="text-muted-foreground">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-4xl font-headline font-bold mb-6">Bâtissons ensemble <span className="text-primary">l'extraordinaire</span>.</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Je suis toujours ouvert à discuter de nouveaux projets, d'idées créatives ou d'opportunités professionnelles.
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                  <Mail className="w-5 h-5 text-primary group-hover:text-white" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase text-muted-foreground">Email</div>
                  <div className="text-lg font-medium">{data.email}</div>
                </div>
              </div>
              
              {data.phoneNumbers && data.phoneNumbers.length > 0 && (
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                    <Phone className="w-5 h-5 text-primary group-hover:text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-muted-foreground">Téléphone</div>
                    <div className="text-lg font-medium flex flex-col">
                      {data.phoneNumbers.map(num => (
                        <span key={num}>{num}</span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-4 mt-8">
                <Button variant="outline" size="icon" className="rounded-xl hover:text-primary hover:border-primary">
                  <Github className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-xl hover:text-primary hover:border-primary">
                  <Linkedin className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-xl hover:text-primary hover:border-primary">
                  <ExternalLink className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
          <InquiryForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t bg-white">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} {data.name}. Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  );
}

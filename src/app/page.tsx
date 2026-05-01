
'use client';

import { useFirestore, useCollection } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Navbar } from '@/components/Navbar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Terminal, ShoppingCart, MessageSquare, Award,
  Clock, ChevronRight, Mail, Phone, CheckCircle2,
  Globe, Server, Cpu
} from 'lucide-react';
import Image from 'next/image';
import { USER_PROFILE, Service } from '@/lib/store';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function HomePage() {
  const db = useFirestore();
  const { data: services } = useCollection(db ? collection(db, 'services') : null);
  const { data: projects } = useCollection(db ? collection(db, 'projects') : null);
  const { data: certificates } = useCollection(db ? collection(db, 'certificates') : null);
  
  const { toast } = useToast();
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [orderForm, setOrderForm] = useState({ name: '', email: '', message: '', budget: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db || !selectedService) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'orders'), {
        clientName: orderForm.name,
        clientEmail: orderForm.email,
        message: orderForm.message,
        budget: Number(orderForm.budget),
        serviceId: selectedService.id,
        serviceTitle: selectedService.title,
        status: 'pending',
        createdAt: serverTimestamp(),
      });
      toast({
        title: "Demande envoyée !",
        description: "Je vous recontacterai très rapidement pour discuter de votre projet.",
      });
      setSelectedService(null);
      setOrderForm({ name: '', email: '', message: '', budget: '' });
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Une erreur est survenue lors de l'envoi de votre demande.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden bg-white">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-8 z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 text-primary text-sm font-semibold border border-primary/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Disponible pour de nouveaux projets
            </div>
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-headline font-bold text-slate-900 leading-[1.1]">
                {USER_PROFILE.name}
              </h1>
              <p className="text-xl lg:text-2xl text-primary font-medium font-headline italic">
                {USER_PROFILE.role}
              </p>
            </div>
            <p className="text-xl text-slate-600 max-w-2xl font-light leading-relaxed">
              {USER_PROFILE.tagline}. Spécialiste des architectures résilientes et des expériences numériques haute performance.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="rounded-full px-8 shadow-xl shadow-primary/20 hover:scale-105 transition-transform">
                Démarrer un projet
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8">
                Mes réalisations
              </Button>
            </div>
          </div>
          <div className="relative w-full max-w-md lg:max-w-none lg:w-[450px]">
             <div className="aspect-square relative rounded-3xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                <Image 
                  src="https://picsum.photos/seed/kasongo/800/800" 
                  alt={USER_PROFILE.name} 
                  fill 
                  className="object-cover"
                  priority
                />
             </div>
             <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border flex items-center gap-4 animate-bounce-slow">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">Ingénieur Certifié</div>
                  <div className="text-xs text-slate-500">Expertise technique validée</div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Stats/Tech Section */}
      <section className="py-12 bg-slate-900 text-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Architecture Web", icon: Globe },
              { label: "Apps Mobiles Native", icon: Cpu },
              { label: "Infrastructure Réseau", icon: Server },
              { label: "Cloud & Firebase", icon: Terminal }
            ].map((tech, i) => (
              <div key={i} className="flex flex-col items-center gap-3 text-center group">
                <div className="p-3 rounded-xl bg-white/5 group-hover:bg-primary/20 transition-colors">
                  <tech.icon className="w-6 h-6 text-primary" />
                </div>
                <span className="text-sm font-medium text-slate-400">{tech.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="container mx-auto px-4 text-center mb-16">
          <Badge className="mb-4">Solutions Professionnelles</Badge>
          <h2 className="text-4xl lg:text-5xl font-headline font-bold mb-4">Mes Services Freelance</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto italic">Des solutions d'ingénierie prêtes à être déployées pour booster votre activité.</p>
        </div>
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services?.map((service: any) => (
            <Card key={service.id} className="relative group overflow-hidden border-2 hover:border-primary transition-all duration-300 rounded-2xl shadow-sm hover:shadow-2xl">
              <CardHeader className="pb-2">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                  <Terminal className="w-7 h-7" />
                </div>
                <CardTitle className="text-2xl font-headline">{service.title}</CardTitle>
                <div className="flex items-baseline gap-1 py-4">
                  <span className="text-3xl font-bold text-primary">{service.price}$</span>
                  <span className="text-sm text-muted-foreground">à partir de</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 mb-6 line-clamp-3 leading-relaxed">{service.description}</p>
                <div className="flex items-center gap-2 text-sm text-slate-500 bg-slate-50 p-2 rounded-lg">
                  <Clock className="w-4 h-4 text-primary" />
                  Livraison estimée : <span className="font-bold text-slate-700">{service.deliveryTime}</span>
                </div>
              </CardContent>
              <CardFooter className="pt-4">
                <Button 
                  className="w-full rounded-xl py-6 text-lg font-bold group-hover:bg-primary shadow-lg shadow-primary/10" 
                  onClick={() => setSelectedService(service)}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Commander
                </Button>
              </CardFooter>
            </Card>
          ))}
          {(!services || services.length === 0) && (
             <div className="col-span-full py-20 text-center border-2 border-dashed rounded-3xl bg-slate-50/50">
                <Terminal className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500 font-medium">Les services arrivent bientôt. Restez connectés.</p>
             </div>
          )}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 container mx-auto px-4">
        <div className="flex items-end justify-between mb-16">
          <div>
            <Badge className="mb-4">Portfolio</Badge>
            <h2 className="text-4xl lg:text-5xl font-headline font-bold">Réalisations récentes</h2>
          </div>
          <Button variant="ghost" className="hidden md:flex">Tout voir <ChevronRight className="w-4 h-4 ml-1" /></Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects?.map((project: any) => (
            <div key={project.id} className="group relative">
              <div className="relative h-[400px] rounded-[2.5rem] overflow-hidden mb-6 shadow-xl">
                <Image 
                  src={project.imageUrl || "https://picsum.photos/seed/p1/800/600"} 
                  alt={project.title} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-10">
                  <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-white/80 text-lg mb-4">{project.description}</p>
                    <div className="flex gap-2">
                       {project.skills?.map((s: string) => (
                         <span key={s} className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs text-white border border-white/20">{s}</span>
                       ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="px-4">
                <h3 className="text-2xl font-bold mb-2 text-slate-900">{project.title}</h3>
                <p className="text-primary font-bold uppercase tracking-wider text-sm">{project.category}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <footer id="contact" className="py-24 bg-white border-t">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div className="space-y-10">
              <div className="space-y-4">
                <h2 className="text-4xl lg:text-5xl font-headline font-bold text-slate-900">Contactez l'Ingénieur</h2>
                <p className="text-xl text-slate-500 font-light leading-relaxed">
                  Une idée ? Un projet ? Ou simplement besoin d'un audit technique de votre infrastructure ? Discutons-en.
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-slate-400 tracking-widest">Email professionnel</div>
                    <a href={`mailto:${USER_PROFILE.email}`} className="text-xl font-bold text-slate-900 hover:text-primary transition-colors">
                      {USER_PROFILE.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-slate-900 group-hover:text-white transition-all">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-slate-400 tracking-widest">Téléphones</div>
                    <div className="space-y-1">
                      {USER_PROFILE.phoneNumbers.map(num => (
                        <div key={num} className="text-xl font-bold text-slate-900">{num}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <Button asChild size="lg" className="bg-green-600 hover:bg-green-700 text-white rounded-2xl py-8 px-10 shadow-xl shadow-green-100 group">
                  <a href={`https://wa.me/${USER_PROFILE.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
                    <MessageSquare className="w-6 h-6 group-hover:scale-110 transition-transform" />
                    <span className="text-lg">Discuter sur WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>

            <div className="bg-slate-50/50 p-10 rounded-[2.5rem] border-2 border-slate-100 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 text-primary opacity-5">
                <Terminal className="w-64 h-64" />
              </div>
              <h3 className="text-2xl font-bold mb-8 relative">Envoyer un message direct</h3>
              <form className="space-y-5 relative">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <Input placeholder="Votre nom" className="rounded-xl py-6 bg-white" />
                  <Input placeholder="Votre email" className="rounded-xl py-6 bg-white" />
                </div>
                <Input placeholder="Sujet du projet" className="rounded-xl py-6 bg-white" />
                <Textarea placeholder="Dites-moi tout sur votre projet..." className="min-h-[150px] rounded-xl bg-white p-5" />
                <Button className="w-full py-8 text-lg font-bold rounded-2xl shadow-xl hover:scale-[1.02] transition-transform">
                  Envoyer le message
                </Button>
              </form>
            </div>
          </div>
          
          <div className="mt-24 pt-10 border-t flex flex-col md:flex-row justify-between items-center gap-6 text-slate-400 text-sm">
            <p>© {new Date().getFullYear()} {USER_PROFILE.name}. Tous droits réservés.</p>
            <div className="flex gap-8">
              <Link href="/login" className="hover:text-primary transition-colors">Portail Admin</Link>
              <span>Ingénierie de précision</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Order Modal */}
      <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
        <DialogContent className="sm:max-w-[500px] rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-headline font-bold">Commander : {selectedService?.title}</DialogTitle>
            <DialogDescription className="pt-2">
              Lancez votre projet dès aujourd'hui. Remplissez ce formulaire et je vous contacterai pour finaliser les détails.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleOrder} className="space-y-5 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Votre Nom</label>
                <Input required placeholder="Ex: Jean Dupont" value={orderForm.name} onChange={e => setOrderForm({...orderForm, name: e.target.value})} className="rounded-xl" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Budget ($)</label>
                <Input type="number" required placeholder="Ex: 500" value={orderForm.budget} onChange={e => setOrderForm({...orderForm, budget: e.target.value})} className="rounded-xl" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Email de contact</label>
              <Input type="email" required placeholder="votre@email.com" value={orderForm.email} onChange={e => setOrderForm({...orderForm, email: e.target.value})} className="rounded-xl" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Détails du projet</label>
              <Textarea required className="min-h-[120px] rounded-xl" placeholder="Décrivez vos besoins spécifiques..." value={orderForm.message} onChange={e => setOrderForm({...orderForm, message: e.target.value})} />
            </div>
            <DialogFooter className="pt-4">
              <Button type="submit" className="w-full py-7 text-lg font-bold rounded-2xl" disabled={isSubmitting}>
                {isSubmitting ? "Traitement..." : "Confirmer ma demande"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}


'use client';

import { useFirestore, useCollection, useDoc } from '@/firebase';
import { collection, addDoc, serverTimestamp, doc } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { Navbar } from '@/components/Navbar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Terminal, ShoppingCart, MessageSquare, Award,
  Clock, ChevronRight, Mail, Phone, Loader2
} from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

// Fallback constant si la DB est vide
const FALLBACK_PROFILE = {
  name: "KASONGO MBAYO REHEMA",
  role: "Ingénieur Mobile, Web & Réseau",
  tagline: "Solutions Numériques & Architecture Système",
  bio: "Ingénieur passionné spécialisé dans le développement d'applications et la gestion d'infrastructures réseaux.",
  email: "paparehemakasongo@gmail.com",
  whatsapp: "243992623141",
  phoneNumbers: ["+243992623141", "+243843557627"]
};

/**
 * Page d'accueil publique du portfolio professionnel.
 * Connectée à Firestore pour les services, projets et profil.
 */
export default function HomePage() {
  const db = useFirestore();
  const { data: profileDoc } = useDoc(db ? doc(db, 'settings', 'profile') : null);
  const { data: services, loading: servicesLoading } = useCollection(db ? collection(db, 'services') : null);
  const { data: projects } = useCollection(db ? collection(db, 'projects') : null);
  
  const profile = profileDoc || FALLBACK_PROFILE;
  const { toast } = useToast();
  const [selectedService, setSelectedService] = useState<any>(null);
  const [orderForm, setOrderForm] = useState({ name: '', email: '', message: '', budget: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!db || !selectedService) return;

    setIsSubmitting(true);
    const orderData = {
      clientName: orderForm.name,
      clientEmail: orderForm.email,
      message: orderForm.message,
      budget: Number(orderForm.budget),
      serviceId: selectedService.id,
      serviceTitle: selectedService.title,
      status: 'pending',
      createdAt: serverTimestamp(),
    };

    addDoc(collection(db, 'orders'), orderData)
      .then(() => {
        toast({
          title: "Demande envoyée !",
          description: "Je vous recontacterai très rapidement pour discuter de votre projet.",
        });
        setSelectedService(null);
        setOrderForm({ name: '', email: '', message: '', budget: '' });
      })
      .catch(async (err) => {
        errorEmitter.emit('permission-error', new FirestorePermissionError({
          path: 'orders',
          operation: 'create',
          requestResourceData: orderData,
        }));
      })
      .finally(() => setIsSubmitting(false));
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
                {profile.name}
              </h1>
              <p className="text-xl lg:text-2xl text-primary font-medium font-headline italic">
                {profile.role}
              </p>
            </div>
            <p className="text-xl text-slate-600 max-w-2xl font-light leading-relaxed">
              {profile.tagline}. {profile.bio}
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="rounded-full px-8 shadow-xl shadow-primary/20 hover:scale-105 transition-transform" asChild>
                <a href="#contact">Démarrer un projet</a>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8" asChild>
                <a href="#projects">Mes réalisations</a>
              </Button>
            </div>
          </div>
          <div className="relative w-full max-w-md lg:max-w-none lg:w-[450px]">
             <div className="aspect-square relative rounded-3xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                <Image 
                  src="https://picsum.photos/seed/kasongo/800/800" 
                  alt={profile.name} 
                  fill 
                  className="object-cover"
                  priority
                />
             </div>
             <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border flex items-center gap-4">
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
          {servicesLoading && <div className="col-span-full py-20 flex justify-center"><Loader2 className="animate-spin text-primary" /></div>}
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
                  Discutons de votre prochaine infrastructure numérique.
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-slate-400 tracking-widest">Email</div>
                    <a href={`mailto:${profile.email}`} className="text-xl font-bold text-slate-900 hover:text-primary transition-colors">
                      {profile.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-600">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-slate-400 tracking-widest">Téléphones</div>
                    <div className="space-y-1">
                      {profile.phoneNumbers?.map((num: string) => (
                        <div key={num} className="text-xl font-bold text-slate-900">{num}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <Button asChild size="lg" className="bg-green-600 hover:bg-green-700 text-white rounded-2xl py-8 px-10">
                  <a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
                    <MessageSquare className="w-6 h-6" />
                    <span className="text-lg">Discuter sur WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>
            
            <div className="bg-slate-50/50 p-10 rounded-[2.5rem] border-2 border-slate-100 shadow-sm">
              <h3 className="text-2xl font-bold mb-8">Envoyer un message direct</h3>
              <form className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <Input placeholder="Votre nom" className="rounded-xl py-6" />
                  <Input placeholder="Votre email" className="rounded-xl py-6" />
                </div>
                <Textarea placeholder="Dites-moi tout sur votre projet..." className="min-h-[150px] rounded-xl" />
                <Button className="w-full py-8 text-lg font-bold rounded-2xl">Envoyer</Button>
              </form>
            </div>
          </div>
        </div>
      </footer>

      {/* Order Dialog */}
      <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
        <DialogContent className="sm:max-w-[500px] rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-headline font-bold">Commander : {selectedService?.title}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleOrder} className="space-y-5 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Votre Nom</label>
                <Input required value={orderForm.name} onChange={e => setOrderForm({...orderForm, name: e.target.value})} className="rounded-xl" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Budget ($)</label>
                <Input type="number" required value={orderForm.budget} onChange={e => setOrderForm({...orderForm, budget: e.target.value})} className="rounded-xl" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Email de contact</label>
              <Input type="email" required value={orderForm.email} onChange={e => setOrderForm({...orderForm, email: e.target.value})} className="rounded-xl" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Détails</label>
              <Textarea required className="min-h-[120px] rounded-xl" value={orderForm.message} onChange={e => setOrderForm({...orderForm, message: e.target.value})} />
            </div>
            <DialogFooter>
              <Button type="submit" className="w-full py-7 font-bold rounded-2xl" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Enregistrement...
                  </>
                ) : "Confirmer la commande"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}


'use client';

import { useFirestore, useCollection } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Navbar } from '@/components/Navbar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Code, Briefcase, User as UserIcon, Mail, Phone, ShoppingCart, 
  MessageSquare, Terminal, Server, Globe, CheckCircle2, Award,
  Clock, ChevronRight
} from 'lucide-react';
import Image from 'next/image';
import { USER_PROFILE, Service, Project, Certificate } from '@/lib/store';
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
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden bg-white border-b">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <Badge variant="secondary" className="px-4 py-1 text-sm bg-primary/10 text-primary border-none">
              {USER_PROFILE.gender} • {USER_PROFILE.role}
            </Badge>
            <h1 className="text-5xl md:text-7xl font-headline font-bold text-slate-900 leading-tight">
              {USER_PROFILE.name}
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl font-light leading-relaxed">
              {USER_PROFILE.tagline}. Passionné par la création d'architectures résilientes et d'interfaces intuitives.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="rounded-full shadow-lg hover:shadow-primary/20">
                Me Contacter
              </Button>
              <Button size="lg" variant="outline" className="rounded-full">
                Voir les Services
              </Button>
            </div>
          </div>
          <div className="w-64 h-64 md:w-80 md:h-80 relative rounded-2xl overflow-hidden shadow-2xl rotate-3">
             <Image 
                src="https://picsum.photos/seed/kasongo/800/800" 
                alt={USER_PROFILE.name} 
                fill 
                className="object-cover"
                data-ai-hint="engineer portrait"
             />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="container mx-auto px-4 text-center mb-16">
          <h2 className="text-4xl font-headline font-bold mb-4">Mes Services Freelance</h2>
          <p className="text-muted-foreground text-lg">Solutions d'ingénierie prêtes pour votre prochain défi technique.</p>
        </div>
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services?.map((service: any) => (
            <Card key={service.id} className="relative group overflow-hidden border-2 hover:border-primary transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
                  <Terminal className="w-6 h-6" />
                </div>
                <CardTitle className="text-2xl">{service.title}</CardTitle>
                <div className="text-3xl font-bold text-primary py-2">{service.price}$ <span className="text-xs text-muted-foreground font-normal">à partir de</span></div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 line-clamp-3">{service.description}</p>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Clock className="w-4 h-4" />
                  Délai : {service.deliveryTime}
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full group-hover:bg-primary transition-colors" 
                  onClick={() => setSelectedService(service)}
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Commander ce Service
                </Button>
              </CardFooter>
            </Card>
          ))}
          {(!services || services.length === 0) && [
            { title: "Développement Web Fullstack", price: 500, delivery: "10 jours" },
            { title: "Application Mobile Native", price: 800, delivery: "15 jours" },
            { title: "Audit & Architecture Réseau", price: 300, delivery: "5 jours" }
          ].map((s, i) => (
            <Card key={i} className="opacity-60 border-dashed border-2">
              <CardHeader>
                 <CardTitle>{s.title}</CardTitle>
                 <div className="text-2xl font-bold">{s.price}$</div>
              </CardHeader>
              <CardContent>
                <p className="text-sm italic">Service en cours de configuration...</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-4xl font-headline font-bold">Réalisations</h2>
          <Button variant="ghost">Tout voir <ChevronRight className="w-4 h-4 ml-1" /></Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects?.map((project: any) => (
            <div key={project.id} className="group cursor-pointer">
              <div className="relative h-64 rounded-3xl overflow-hidden mb-4">
                <Image src={project.imageUrl || "https://picsum.photos/seed/p1/800/600"} alt={project.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <p className="text-white font-medium">{project.description}</p>
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-1">{project.title}</h3>
              <p className="text-primary font-medium">{project.category}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Certificates Section */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-headline font-bold mb-12 text-center">Certifications & Expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {certificates?.map((cert: any) => (
              <div key={cert.id} className="flex items-start gap-4 p-6 rounded-2xl bg-white/5 border border-white/10">
                <Award className="w-8 h-8 text-primary shrink-0" />
                <div>
                  <h4 className="font-bold text-lg">{cert.title}</h4>
                  <p className="text-white/60 text-sm">{cert.platform} • {cert.issueDate}</p>
                </div>
              </div>
            ))}
            {(!certificates || certificates.length === 0) && (
              <div className="flex items-center gap-4 p-6 rounded-2xl bg-white/5 border border-white/10">
                <CheckCircle2 className="w-8 h-8 text-green-500" />
                <p>Ingénieur Certifié en Programmation Mobile & Réseaux</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer Contact */}
      <footer className="py-20 bg-white border-t">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl font-headline font-bold mb-6">Prêt à démarrer ?</h2>
            <div className="space-y-4 text-lg">
              <a href={`mailto:${USER_PROFILE.email}`} className="flex items-center gap-3 hover:text-primary transition-colors">
                <Mail className="w-6 h-6" /> {USER_PROFILE.email}
              </a>
              <div className="flex flex-col gap-2">
                {USER_PROFILE.phoneNumbers.map(num => (
                  <div key={num} className="flex items-center gap-3">
                    <Phone className="w-6 h-6" /> {num}
                  </div>
                ))}
              </div>
              <Button asChild size="lg" className="bg-green-600 hover:bg-green-700 text-white rounded-xl mt-4">
                <a href={`https://wa.me/${USER_PROFILE.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  Discuter sur WhatsApp
                </a>
              </Button>
            </div>
          </div>
          <div className="bg-slate-50 p-8 rounded-3xl border">
            <h3 className="text-2xl font-bold mb-6">Envoyer un message direct</h3>
            <form className="space-y-4">
              <Input placeholder="Votre nom" />
              <Input placeholder="Votre email" />
              <Textarea placeholder="Votre message..." className="min-h-[120px]" />
              <Button className="w-full py-6 text-lg">Envoyer le message</Button>
            </form>
          </div>
        </div>
      </footer>

      {/* Order Modal */}
      <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-2xl">Commander : {selectedService?.title}</DialogTitle>
            <DialogDescription>
              Veuillez remplir ces quelques informations pour que je puisse préparer un devis personnalisé.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleOrder} className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Votre Nom</label>
                <Input required value={orderForm.name} onChange={e => setOrderForm({...orderForm, name: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Budget Souhaité ($)</label>
                <Input type="number" required value={orderForm.budget} onChange={e => setOrderForm({...orderForm, budget: e.target.value})} />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Email de contact</label>
              <Input type="email" required value={orderForm.email} onChange={e => setOrderForm({...orderForm, email: e.target.value})} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Détails du projet</label>
              <Textarea required className="min-h-[100px]" placeholder="Décrivez brièvement vos besoins..." value={orderForm.message} onChange={e => setOrderForm({...orderForm, message: e.target.value})} />
            </div>
            <DialogFooter>
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Envoi en cours..." : "Confirmer ma demande de service"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

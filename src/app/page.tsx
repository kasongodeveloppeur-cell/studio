'use client';

import { useFirestore, useCollection, useDoc } from '@/firebase';
import { collection, addDoc, serverTimestamp, doc, updateDoc, increment } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { Navbar } from '@/components/Navbar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Terminal, ShoppingCart, MessageSquare, Award,
  Clock, ChevronRight, Mail, Phone, Loader2,
  Code2, CheckCircle2
} from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const FALLBACK_PROFILE = {
  name: "KASONGO MBAYO REHEMA",
  role: "Ingénieur Mobile, Web & Réseau",
  tagline: "Solutions Numériques & Architecture Système",
  bio: "Ingénieur passionné spécialisé dans le développement d'applications et la gestion d'infrastructures réseaux.",
  email: "paparehemakasongo@gmail.com",
  whatsapp: "243992623141",
  phoneNumbers: ["+243992623141", "+243843557627"],
  skills: ["React Native", "Flutter", "NextJS", "Firebase", "Cisco Networking", "Cybersecurity"]
};

export default function HomePage() {
  const db = useFirestore();
  const { data: profileDoc } = useDoc(db ? doc(db, 'settings', 'profile') : null);
  const { data: services, loading: servicesLoading } = useCollection(db ? collection(db, 'services') : null);
  const { data: projects } = useCollection(db ? collection(db, 'projects') : null);
  const { data: certs } = useCollection(db ? collection(db, 'certificates') : null);
  
  const profile = profileDoc || FALLBACK_PROFILE;
  const { toast } = useToast();
  const [selectedService, setSelectedService] = useState<any>(null);
  const [orderForm, setOrderForm] = useState({ name: '', email: '', message: '', budget: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Tracking des visites
  useEffect(() => {
    if (!db) return;
    const statsRef = doc(db, 'settings', 'stats');
    updateDoc(statsRef, { 
      totalVisits: increment(1),
      lastVisit: serverTimestamp() 
    }).catch(() => {
      // Si le document n'existe pas, on l'ignore ou on l'initialise
    });
  }, [db]);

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
          description: "Je vous recontacterai très rapidement.",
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
      <section className="relative py-20 lg:py-32 overflow-hidden bg-white">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-8 z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 text-primary text-sm font-semibold border border-primary/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Disponible pour expertises techniques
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
            
            {/* Skills Badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              {profile.skills?.map((skill: string) => (
                <Badge key={skill} variant="secondary" className="px-3 py-1 text-xs font-medium bg-slate-100 text-slate-700">
                  <Code2 className="w-3 h-3 mr-1" />
                  {skill}
                </Badge>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="rounded-full px-8 shadow-xl shadow-primary/20 hover:scale-105 transition-transform" asChild>
                <a href="#contact">Me Contacter</a>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8" asChild>
                <a href="#projects">Portfolio</a>
              </Button>
            </div>
          </div>
          <div className="relative w-full max-w-md lg:max-w-none lg:w-[450px]">
             <div className="aspect-square relative rounded-3xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500 border-8 border-white">
                <Image 
                  src="https://picsum.photos/seed/kasongo/800/800" 
                  alt={profile.name} 
                  fill 
                  className="object-cover"
                  priority
                />
             </div>
             <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">Ingénieur Certifié</div>
                  <div className="text-xs text-slate-500">{certs?.length || 0} Certifications Actives</div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="container mx-auto px-4 text-center mb-16">
          <Badge className="mb-4">Prestations d'Expert</Badge>
          <h2 className="text-4xl lg:text-5xl font-headline font-bold mb-4">Mes Services Freelance</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto italic">Des solutions d'ingénierie robustes pour vos besoins technologiques.</p>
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
                  Délai moyen : <span className="font-bold text-slate-700">{service.deliveryTime}</span>
                </div>
              </CardContent>
              <CardFooter className="pt-4">
                <Button 
                  className="w-full rounded-xl py-6 text-lg font-bold group-hover:bg-primary shadow-lg shadow-primary/10" 
                  onClick={() => setSelectedService(service)}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Lancer une commande
                </Button>
              </CardFooter>
            </Card>
          ))}
          {servicesLoading && <div className="col-span-full py-20 flex justify-center"><Loader2 className="animate-spin text-primary" /></div>}
        </div>
      </section>

      {/* Certificates Section */}
      {certs && certs.length > 0 && (
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <Badge className="mb-4">Validation Académique</Badge>
              <h2 className="text-4xl lg:text-5xl font-headline font-bold">Certifications & Diplômes</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certs.map((cert: any) => (
                <div key={cert.id} className="bg-white p-6 rounded-2xl shadow-sm border flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{cert.title}</h3>
                    <p className="text-sm text-muted-foreground">{cert.platform}</p>
                    <p className="text-xs text-primary font-medium mt-1">{cert.issueDate}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects Section */}
      <section id="projects" className="py-24 container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4">
          <div>
            <Badge className="mb-4">Portfolio Technique</Badge>
            <h2 className="text-4xl lg:text-5xl font-headline font-bold">Dernières Réalisations</h2>
          </div>
          <Button variant="ghost">Voir tout l'historique <ChevronRight className="w-4 h-4 ml-1" /></Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects?.map((project: any) => (
            <div key={project.id} className="group relative">
              <div className="relative h-[400px] rounded-[2.5rem] overflow-hidden mb-6 shadow-xl border-4 border-white">
                <Image 
                  src={project.imageUrl || "https://picsum.photos/seed/p1/800/600"} 
                  alt={project.title} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-10">
                  <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-white text-lg mb-4 font-light">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                       {project.skills?.map((s: string) => (
                         <span key={s} className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] text-white border border-white/20 uppercase tracking-wider">{s}</span>
                       ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="px-4">
                <h3 className="text-2xl font-bold mb-1 text-slate-900">{project.title}</h3>
                <p className="text-primary font-bold uppercase tracking-widest text-xs">{project.category}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="py-24 bg-slate-900 text-white border-t border-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div className="space-y-10">
              <div className="space-y-4">
                <h2 className="text-4xl lg:text-5xl font-headline font-bold">Contactez l'Ingénieur</h2>
                <p className="text-xl text-slate-400 font-light leading-relaxed">
                  Prêt à collaborer sur vos infrastructures Web, Mobile ou Réseau.
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center text-primary border border-primary/20">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-slate-500 tracking-widest">Email Direct</div>
                    <a href={`mailto:${profile.email}`} className="text-xl font-bold hover:text-primary transition-colors">
                      {profile.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-400 border border-slate-700">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-slate-500 tracking-widest">Téléphones Professionnels</div>
                    <div className="space-y-1">
                      {profile.phoneNumbers?.map((num: string) => (
                        <div key={num} className="text-xl font-bold">{num}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <Button asChild size="lg" className="bg-green-600 hover:bg-green-700 text-white rounded-2xl py-8 px-10 shadow-xl shadow-green-900/20">
                  <a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
                    <MessageSquare className="w-6 h-6" />
                    <span className="text-lg">Démarrer sur WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>
            
            <div className="bg-white/5 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/10 shadow-2xl">
              <h3 className="text-2xl font-bold mb-8">Briefing de projet rapide</h3>
              <form className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <Input placeholder="Votre nom" className="bg-white/5 border-white/10 rounded-xl py-6 text-white" />
                  <Input placeholder="Votre email" className="bg-white/5 border-white/10 rounded-xl py-6 text-white" />
                </div>
                <Textarea placeholder="Dites-moi tout sur votre projet..." className="bg-white/5 border-white/10 min-h-[150px] rounded-xl text-white" />
                <Button className="w-full py-8 text-lg font-bold rounded-2xl">Envoyer la demande</Button>
              </form>
            </div>
          </div>
          <div className="mt-20 pt-8 border-t border-white/5 text-center text-slate-500 text-sm">
            © {new Date().getFullYear()} KASONGO MBAYO REHEMA • Expert Solutions Numériques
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
                {isSubmitting ? <Loader2 className="animate-spin" /> : "Confirmer la commande"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

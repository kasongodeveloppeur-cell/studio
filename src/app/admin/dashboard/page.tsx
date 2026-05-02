'use client';

import { useFirestore, useCollection, useDoc } from '@/firebase';
import { collection, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Briefcase, ShoppingCart, TrendingUp, UserCircle, 
  Save, Loader2, Eye, Plus, X, Award, Settings
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';

export default function AdminDashboard() {
  const db = useFirestore();
  const { toast } = useToast();
  const { data: orders } = useCollection(db ? collection(db, 'orders') : null);
  const { data: projects } = useCollection(db ? collection(db, 'projects') : null);
  const { data: profileData, loading: profileLoading } = useDoc(db ? doc(db, 'settings', 'profile') : null);
  const { data: statsData } = useDoc(db ? doc(db, 'settings', 'stats') : null);
  
  const [profile, setProfile] = useState<any>({
    name: '', role: '', tagline: '', bio: '', email: '', whatsapp: '', 
    phoneNumbers: [''], skills: []
  });
  const [newSkill, setNewSkill] = useState('');

  useEffect(() => {
    if (profileData) setProfile(profileData);
  }, [profileData]);

  const saveProfile = () => {
    if (!db) return;
    const docRef = doc(db, 'settings', 'profile');
    const updateData = { ...profile, updatedAt: serverTimestamp() };

    setDoc(docRef, updateData, { merge: true })
      .then(() => {
        toast({ title: "Profil mis à jour", description: "Les modifications sont visibles sur le portfolio." });
      })
      .catch(async (err) => {
        errorEmitter.emit('permission-error', new FirestorePermissionError({
          path: docRef.path,
          operation: 'write',
          requestResourceData: updateData,
        }));
      });
  };

  const addSkill = () => {
    if (newSkill.trim() && !profile.skills?.includes(newSkill.trim())) {
      setProfile({ ...profile, skills: [...(profile.skills || []), newSkill.trim()] });
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setProfile({ ...profile, skills: profile.skills.filter((s: string) => s !== skillToRemove) });
  };

  const stats = [
    { title: 'Visites Portfolio', value: statsData?.totalVisits || 0, icon: Eye, color: 'text-purple-500' },
    { title: 'Commandes Total', value: orders?.length || 0, icon: ShoppingCart, color: 'text-green-500' },
    { title: 'Projets Actifs', value: projects?.length || 0, icon: Briefcase, color: 'text-blue-500' },
    { title: 'Revenus Est.', value: (orders?.reduce((acc: number, o: any) => acc + (o.budget || 0), 0) || 0) + '$', icon: TrendingUp, color: 'text-emerald-500' },
  ];

  if (profileLoading && !profileData) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-headline font-bold">Plateforme de Pilotage</h1>
          <p className="text-muted-foreground">Suivez vos performances et gérez votre identité.</p>
        </div>
        <div className="text-xs text-muted-foreground bg-white px-3 py-1 rounded-full border">
          Dernière visite : {statsData?.lastVisit?.toDate().toLocaleString() || 'N/A'}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.title}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{s.title}</p>
                  <h3 className="text-3xl font-bold mt-1">{s.value}</h3>
                </div>
                <div className={`p-3 rounded-2xl bg-muted/50 ${s.color}`}>
                  <s.icon className="w-6 h-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="bg-white p-1 rounded-xl border">
          <TabsTrigger value="profile" className="rounded-lg">
            <UserCircle className="w-4 h-4 mr-2" />
            Profil & Compétences
          </TabsTrigger>
          <TabsTrigger value="stats" className="rounded-lg">
            <TrendingUp className="w-4 h-4 mr-2" />
            Analytique Commandes
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card className="border-none shadow-xl bg-white/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-primary" />
                Édition du Portfolio Professionnel
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-widest text-[10px]">Identité</label>
                  <Input value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} className="rounded-xl border-slate-200" placeholder="Votre nom complet" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-widest text-[10px]">Expertise Principale</label>
                  <Input value={profile.role} onChange={e => setProfile({...profile, role: e.target.value})} className="rounded-xl border-slate-200" placeholder="Ex: Ingénieur Logiciel Senior" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 uppercase tracking-widest text-[10px]">Slogan / Headline</label>
                <Input value={profile.tagline} onChange={e => setProfile({...profile, tagline: e.target.value})} className="rounded-xl border-slate-200" placeholder="Une phrase qui claque" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 uppercase tracking-widest text-[10px]">Bio Professionnelle</label>
                <Textarea value={profile.bio} onChange={e => setProfile({...profile, bio: e.target.value})} className="min-h-[120px] rounded-xl border-slate-200" placeholder="Décrivez votre parcours..." />
              </div>

              {/* Skills Section */}
              <div className="space-y-4 p-6 bg-slate-50 rounded-2xl border">
                <label className="text-sm font-bold text-slate-700 uppercase tracking-widest text-[10px]">Compétences & Technologies</label>
                <div className="flex gap-2">
                  <Input 
                    value={newSkill} 
                    onChange={e => setNewSkill(e.target.value)} 
                    placeholder="Ajouter une techno (ex: React Native)" 
                    className="rounded-xl bg-white"
                    onKeyDown={e => e.key === 'Enter' && addSkill()}
                  />
                  <Button onClick={addSkill} size="icon" className="shrink-0 rounded-xl">
                    <Plus className="w-5 h-5" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {profile.skills?.map((skill: string) => (
                    <Badge key={skill} variant="secondary" className="pl-3 pr-1 py-1 rounded-full bg-white border flex items-center gap-2">
                      {skill}
                      <button onClick={() => removeSkill(skill)} className="hover:text-destructive p-0.5 rounded-full hover:bg-slate-100">
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                  {(!profile.skills || profile.skills.length === 0) && <p className="text-xs text-muted-foreground italic">Aucune compétence listée.</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-widest text-[10px]">Email Pro</label>
                  <Input value={profile.email} onChange={e => setProfile({...profile, email: e.target.value})} className="rounded-xl" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-widest text-[10px]">WhatsApp</label>
                  <Input value={profile.whatsapp} onChange={e => setProfile({...profile, whatsapp: e.target.value})} className="rounded-xl" placeholder="Ex: 243992623141" />
                </div>
              </div>

              <Button onClick={saveProfile} className="w-full py-7 rounded-2xl font-bold shadow-lg shadow-primary/20 text-lg">
                <Save className="w-5 h-5 mr-2" />
                Enregistrer la mise à jour
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="stats">
          <Card>
            <CardHeader>
              <CardTitle>Flux des Commandes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {orders?.map((order: any) => (
                  <div key={order.id} className="flex items-center justify-between p-4 border rounded-2xl hover:bg-muted/10 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <UserCircle className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-bold">{order.clientName}</p>
                        <p className="text-xs text-muted-foreground">{order.serviceTitle}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-emerald-600">{order.budget}$</p>
                      <span className="text-[10px] font-bold uppercase bg-slate-100 px-2 py-1 rounded-md text-slate-600">{order.status}</span>
                    </div>
                  </div>
                ))}
                {orders?.length === 0 && <p className="text-center py-12 text-muted-foreground italic">Aucune commande encore enregistrée.</p>}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

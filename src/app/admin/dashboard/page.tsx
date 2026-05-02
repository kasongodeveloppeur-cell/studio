
'use client';

import { useFirestore, useCollection, useDoc } from '@/firebase';
import { collection, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Briefcase, ShoppingCart, TrendingUp, Settings, UserCircle, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect } from 'react';

export default function AdminDashboard() {
  const db = useFirestore();
  const { toast } = useToast();
  const { data: orders } = useCollection(db ? collection(db, 'orders') : null);
  const { data: projects } = useCollection(db ? collection(db, 'projects') : null);
  const { data: profileData } = useDoc(db ? doc(db, 'settings', 'profile') : null);
  
  const [profile, setProfile] = useState<any>({
    name: '', role: '', tagline: '', bio: '', email: '', whatsapp: '', phoneNumbers: ['']
  });

  useEffect(() => {
    if (profileData) setProfile(profileData);
  }, [profileData]);

  const saveProfile = async () => {
    if (!db) return;
    const docRef = doc(db, 'settings', 'profile');
    await setDoc(docRef, { ...profile, updatedAt: serverTimestamp() }, { merge: true });
    toast({ title: "Profil mis à jour", description: "Les modifications sont visibles sur le portfolio." });
  };

  const stats = [
    { title: 'Projets', value: projects?.length || 0, icon: Briefcase, color: 'text-blue-500' },
    { title: 'Commandes', value: orders?.length || 0, icon: ShoppingCart, color: 'text-green-500' },
    { title: 'Revenus Est.', value: (orders?.reduce((acc: number, o: any) => acc + (o.budget || 0), 0) || 0) + '$', icon: TrendingUp, color: 'text-emerald-500' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Administration Élite</h1>
        <p className="text-muted-foreground">Pilotez votre business en temps réel.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((s) => (
          <Card key={s.title}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{s.title}</p>
                  <h3 className="text-2xl font-bold">{s.value}</h3>
                </div>
                <div className={`p-3 rounded-xl bg-muted ${s.color}`}>
                  <s.icon className="w-6 h-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Aperçu</TabsTrigger>
          <TabsTrigger value="profile">Configuration Profil</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <Card>
            <CardHeader>
              <CardTitle>Dernières Commandes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {orders?.map((order: any) => (
                  <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-bold">{order.clientName}</p>
                      <p className="text-sm text-muted-foreground">{order.serviceTitle}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">{order.budget}$</p>
                      <span className="text-[10px] uppercase bg-primary/10 px-2 py-1 rounded text-primary">{order.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserCircle className="w-5 h-5" />
                Édition du Portfolio
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Nom complet</label>
                  <Input value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Rôle (Titre)</label>
                  <Input value={profile.role} onChange={e => setProfile({...profile, role: e.target.value})} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Slogan</label>
                <Input value={profile.tagline} onChange={e => setProfile({...profile, tagline: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Bio complète</label>
                <Textarea value={profile.bio} onChange={e => setProfile({...profile, bio: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email professionnel</label>
                  <Input value={profile.email} onChange={e => setProfile({...profile, email: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">WhatsApp (sans +)</label>
                  <Input value={profile.whatsapp} onChange={e => setProfile({...profile, whatsapp: e.target.value})} />
                </div>
              </div>
              <Button onClick={saveProfile} className="w-full">
                <Save className="w-4 h-4 mr-2" />
                Enregistrer les modifications Firestore
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

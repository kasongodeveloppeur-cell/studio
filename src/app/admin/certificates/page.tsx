'use client';

import { useState } from 'react';
import { useFirestore, useCollection } from '@/firebase';
import { collection, doc, setDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Award, Plus, Trash2, Calendar } from 'lucide-react';

export default function CertificatesAdmin() {
  const db = useFirestore();
  const { data: certs, loading } = useCollection(db ? collection(db, 'certificates') : null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!db) return;

    const formData = new FormData(e.currentTarget);
    const data = {
      title: formData.get('title') as string,
      platform: formData.get('platform') as string,
      issueDate: formData.get('issueDate') as string,
      imageUrl: formData.get('imageUrl') as string || '',
      createdAt: serverTimestamp(),
    };

    const certId = doc(collection(db, 'certificates')).id;
    const docRef = doc(db, 'certificates', certId);

    setDoc(docRef, data)
      .catch(async () => {
        errorEmitter.emit('permission-error', new FirestorePermissionError({
          path: docRef.path,
          operation: 'create',
          requestResourceData: data,
        }));
      });

    setIsDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    if (!db || !confirm('Supprimer ce certificat ?')) return;
    const docRef = doc(db, 'certificates', id);
    deleteDoc(docRef).catch(async () => {
      errorEmitter.emit('permission-error', new FirestorePermissionError({
        path: docRef.path,
        operation: 'delete',
      }));
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Certifications</h1>
          <p className="text-muted-foreground">Valorisez votre expertise académique et technique.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Nouvelle Certification
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Ajouter une Certification</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 pt-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Titre du diplôme/certificat</label>
                <Input name="title" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Organisme / Plateforme</label>
                <Input name="platform" placeholder="Coursera, Google, Université..." required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Date d'obtention</label>
                <Input name="issueDate" placeholder="Janvier 2024" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Lien Image/Badge (Optionnel)</label>
                <Input name="imageUrl" placeholder="https://..." />
              </div>
              <Button type="submit" className="w-full">Enregistrer</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {certs?.map((cert: any) => (
          <Card key={cert.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6 flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg leading-tight">{cert.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{cert.platform}</p>
                  <div className="flex items-center gap-1 text-xs text-slate-500 mt-2">
                    <Calendar className="w-3 h-3" />
                    Obtenu en {cert.issueDate}
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDelete(cert.id)}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
      {loading && <p className="text-center py-12">Chargement...</p>}
    </div>
  );
}

'use client';

import { useState } from 'react';
import { useFirestore, useCollection } from '@/firebase';
import { collection, doc, setDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Briefcase, Plus, Trash2, Edit2, ExternalLink } from 'lucide-react';
import Image from 'next/image';

export default function ProjectsAdmin() {
  const db = useFirestore();
  const { data: projects, loading } = useCollection(db ? collection(db, 'projects') : null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!db) return;

    const formData = new FormData(e.currentTarget);
    const data = {
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      category: formData.get('category') as string,
      imageUrl: formData.get('imageUrl') as string || 'https://picsum.photos/seed/project/800/600',
      skills: (formData.get('skills') as string).split(',').map(s => s.trim()),
      updatedAt: serverTimestamp(),
    };

    const projectId = editingProject?.id || doc(collection(db, 'projects')).id;
    const docRef = doc(db, 'projects', projectId);

    setDoc(docRef, data, { merge: true })
      .catch(async () => {
        errorEmitter.emit('permission-error', new FirestorePermissionError({
          path: docRef.path,
          operation: 'write',
          requestResourceData: data,
        }));
      });

    setIsDialogOpen(false);
    setEditingProject(null);
  };

  const handleDelete = (id: string) => {
    if (!db || !confirm('Supprimer ce projet ?')) return;
    const docRef = doc(db, 'projects', id);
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
          <h1 className="text-3xl font-bold font-headline">Réalisations</h1>
          <p className="text-muted-foreground">Gérez votre portfolio de projets.</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingProject(null)}>
              <Plus className="w-4 h-4 mr-2" />
              Nouveau Projet
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>{editingProject ? 'Modifier' : 'Ajouter'} un Projet</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Titre</label>
                  <Input name="title" defaultValue={editingProject?.title} required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Catégorie</label>
                  <Input name="category" defaultValue={editingProject?.category} required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">URL de l'image</label>
                <Input name="imageUrl" defaultValue={editingProject?.imageUrl} placeholder="https://..." />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Skills (séparés par des virgules)</label>
                <Input name="skills" defaultValue={editingProject?.skills?.join(', ')} placeholder="React, Node.js, Firebase..." />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Description</label>
                <Textarea name="description" defaultValue={editingProject?.description} required />
              </div>
              <Button type="submit" className="w-full">Enregistrer le projet</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects?.map((project: any) => (
          <Card key={project.id} className="group overflow-hidden">
            <div className="relative h-40 w-full bg-muted">
              <Image src={project.imageUrl || "https://picsum.photos/seed/p1/800/600"} alt={project.title} fill className="object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <Button variant="secondary" size="icon" onClick={() => { setEditingProject(project); setIsDialogOpen(true); }}>
                  <Edit2 className="w-4 h-4" />
                </Button>
                <Button variant="destructive" size="icon" onClick={() => handleDelete(project.id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <CardContent className="p-4">
              <h3 className="font-bold truncate">{project.title}</h3>
              <p className="text-xs text-primary font-medium">{project.category}</p>
              <div className="mt-2 flex flex-wrap gap-1">
                {project.skills?.slice(0, 3).map((s: string) => (
                  <span key={s} className="text-[10px] bg-muted px-1.5 py-0.5 rounded-full">{s}</span>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      {loading && <p className="text-center py-12">Chargement des projets...</p>}
    </div>
  );
}

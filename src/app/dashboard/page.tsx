
'use client';

import { useState } from 'react';
import { usePortfolio, Project } from '@/lib/store';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Plus, Sparkles, Trash2, Save, User as UserIcon, Code, Briefcase, Wand2, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { 
  optimizeProjectDescription, 
  generateProfessionalSummary, 
} from '@/ai/flows';

export default function DashboardPage() {
  const { data, updateData } = usePortfolio();
  const { toast } = useToast();
  const [isAiLoading, setIsAiLoading] = useState(false);

  if (!data) return null;

  const handleSave = () => {
    updateData(data);
    toast({
      title: "Paramètres enregistrés",
      description: "Votre portfolio a été mis à jour avec succès.",
    });
  };

  const handleAiOptimizeDescription = async (projectId: string) => {
    const project = data.projects.find(p => p.id === projectId);
    if (!project) return;

    setIsAiLoading(true);
    try {
      const result = await optimizeProjectDescription({ projectDescription: project.description });
      const newProjects = data.projects.map(p => 
        p.id === projectId ? { ...p, description: result.optimizedDescription } : p
      );
      updateData({ ...data, projects: newProjects });
      toast({
        title: "Optimisation IA terminée",
        description: "La description de votre projet a été affinée.",
      });
    } catch (err) {
      toast({
        title: "Échec de l'optimisation",
        variant: "destructive",
        description: "Une erreur est survenue avec l'assistant IA.",
      });
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleAiGenerateSummary = async () => {
    setIsAiLoading(true);
    try {
      const result = await generateProfessionalSummary({
        skills: data.skills,
        experience: data.experiences.map(e => `${e.role} chez ${e.company}`),
        projectDescriptions: data.projects.map(p => p.description)
      });
      updateData({ ...data, bio: result.summary });
      toast({
        title: "Résumé généré",
        description: "Votre bio a été mise à jour avec un résumé créé par l'IA.",
      });
    } catch (err) {
      toast({
        title: "Échec de la génération",
        variant: "destructive",
        description: "Impossible de générer le résumé pour le moment.",
      });
    } finally {
      setIsAiLoading(false);
    }
  };

  const addProject = () => {
    const newProject: Project = {
      id: Math.random().toString(36).substr(2, 9),
      title: "Nouveau Projet",
      description: "Description courte de votre travail.",
      category: "Catégorie",
      imageUrl: "https://picsum.photos/seed/new/800/600",
      skills: []
    };
    updateData({ ...data, projects: [...data.projects, newProject] });
  };

  const deleteProject = (id: string) => {
    updateData({ ...data, projects: data.projects.filter(p => p.id !== id) });
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-headline font-bold text-primary">Tableau de Bord</h1>
            <p className="text-muted-foreground">Gérez votre contenu et optimisez votre visibilité.</p>
          </div>
          <Button onClick={handleSave} className="bg-primary hover:bg-primary/90">
            <Save className="w-4 h-4 mr-2" />
            Enregistrer les modifications
          </Button>
        </div>

        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-3 mb-8">
            <TabsTrigger value="profile">
              <UserIcon className="w-4 h-4 mr-2" />
              Profil
            </TabsTrigger>
            <TabsTrigger value="projects">
              <Code className="w-4 h-4 mr-2" />
              Projets
            </TabsTrigger>
            <TabsTrigger value="experience">
              <Briefcase className="w-4 h-4 mr-2" />
              Carrière
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-xl flex items-center gap-2">
                  <UserIcon className="w-5 h-5 text-primary" />
                  Informations de base
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Nom complet</label>
                    <Input value={data.name} onChange={(e) => updateData({...data, name: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email professionnel</label>
                    <Input value={data.email} onChange={(e) => updateData({...data, email: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Slogan</label>
                  <Input value={data.tagline} onChange={(e) => updateData({...data, tagline: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-primary">Bio / À propos</label>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-accent hover:text-accent hover:bg-accent/10"
                      onClick={handleAiGenerateSummary}
                      disabled={isAiLoading}
                    >
                      {isAiLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Wand2 className="w-4 h-4 mr-2" />}
                      Générer avec l'IA
                    </Button>
                  </div>
                  <Textarea 
                    value={data.bio} 
                    onChange={(e) => updateData({...data, bio: e.target.value})} 
                    className="min-h-[150px]"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="projects" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-headline font-bold">Gérer les Projets</h2>
              <Button onClick={addProject} variant="outline" className="border-primary text-primary hover:bg-primary/10">
                <Plus className="w-4 h-4 mr-2" />
                Ajouter un Projet
              </Button>
            </div>
            
            <div className="grid grid-cols-1 gap-6">
              {data.projects.map((project) => (
                <Card key={project.id} className="relative">
                  <CardContent className="pt-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                      <div className="md:col-span-1">
                        <div className="aspect-video relative rounded-lg overflow-hidden bg-muted">
                           <Image src={project.imageUrl} alt={project.title} fill className="object-cover" />
                        </div>
                        <Input className="mt-2 text-xs" value={project.imageUrl} onChange={(e) => {
                          const newProjects = data.projects.map(p => p.id === project.id ? {...p, imageUrl: e.target.value} : p);
                          updateData({...data, projects: newProjects});
                        }} />
                      </div>
                      <div className="md:col-span-3 space-y-4">
                        <div className="flex gap-4">
                          <Input 
                            className="font-bold text-lg" 
                            value={project.title} 
                            placeholder="Titre du Projet"
                            onChange={(e) => {
                              const newProjects = data.projects.map(p => p.id === project.id ? {...p, title: e.target.value} : p);
                              updateData({...data, projects: newProjects});
                            }}
                          />
                          <Input 
                            className="w-1/3" 
                            value={project.category} 
                            placeholder="Catégorie"
                            onChange={(e) => {
                              const newProjects = data.projects.map(p => p.id === project.id ? {...p, category: e.target.value} : p);
                              updateData({...data, projects: newProjects});
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                           <div className="flex items-center justify-between">
                              <label className="text-xs font-semibold text-muted-foreground">Description</label>
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="h-7 text-xs text-accent hover:bg-accent/10"
                                onClick={() => handleAiOptimizeDescription(project.id)}
                                disabled={isAiLoading}
                              >
                                <Sparkles className="w-3 h-3 mr-1" />
                                Optimiser par l'IA
                              </Button>
                           </div>
                           <Textarea 
                            value={project.description} 
                            placeholder="De quoi parle ce projet ?"
                            onChange={(e) => {
                              const newProjects = data.projects.map(p => p.id === project.id ? {...p, description: e.target.value} : p);
                              updateData({...data, projects: newProjects});
                            }}
                            className="min-h-[100px]"
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="absolute top-2 right-2 text-destructive hover:text-destructive hover:bg-destructive/10"
                    onClick={() => deleteProject(project.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="experience" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-xl">Historique professionnel</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {data.experiences.map((exp) => (
                  <div key={exp.id} className="p-4 border rounded-lg bg-background space-y-3 relative group">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input placeholder="Rôle" value={exp.role} onChange={(e) => {
                        const newExp = data.experiences.map(item => item.id === exp.id ? {...item, role: e.target.value} : item);
                        updateData({...data, experiences: newExp});
                      }} />
                      <Input placeholder="Durée" value={exp.duration} onChange={(e) => {
                        const newExp = data.experiences.map(item => item.id === exp.id ? {...item, duration: e.target.value} : item);
                        updateData({...data, experiences: newExp});
                      }} />
                    </div>
                    <Input placeholder="Entreprise" value={exp.company} className="text-primary font-medium" onChange={(e) => {
                        const newExp = data.experiences.map(item => item.id === exp.id ? {...item, company: e.target.value} : item);
                        updateData({...data, experiences: newExp});
                    }} />
                    <Textarea placeholder="Description" value={exp.description} onChange={(e) => {
                        const newExp = data.experiences.map(item => item.id === exp.id ? {...item, description: e.target.value} : item);
                        updateData({...data, experiences: newExp});
                    }} />
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-destructive"
                      onClick={() => {
                        updateData({...data, experiences: data.experiences.filter(item => item.id !== exp.id)});
                      }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                <Button variant="outline" className="w-full border-dashed" onClick={() => {
                  updateData({...data, experiences: [...data.experiences, {
                    id: Math.random().toString(),
                    role: "Nouveau poste",
                    company: "Nom de l'entreprise",
                    duration: "202x - Présent",
                    description: ""
                  }]});
                }}>
                  <Plus className="w-4 h-4 mr-2" />
                  Ajouter une expérience
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

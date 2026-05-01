'use client';

import { useState, useEffect } from 'react';

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  skills: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  description: string;
}

export interface PortfolioData {
  name: string;
  tagline: string;
  bio: string;
  email: string;
  phoneNumbers: string[];
  skills: string[];
  projects: Project[];
  experiences: Experience[];
}

const DEFAULT_DATA: PortfolioData = {
  name: "Kasongo",
  tagline: "Expert en Solutions Technologiques",
  bio: "Je me spécialise dans le développement de solutions innovantes et l'accompagnement technique pour des projets d'envergure. Passionné par l'impact de la technologie sur le développement.",
  email: "paparehemakasongo@gmail.com",
  phoneNumbers: ["+243992623141", "+243843557627"],
  skills: ["Gestion de Projet", "Consultance Tech", "Développement Web", "Architecture Système"],
  projects: [
    {
      id: "1",
      title: "Système de Gestion Intégré",
      description: "Conception et déploiement d'une plateforme de gestion centralisée pour optimiser les flux opérationnels.",
      category: "Logiciel",
      imageUrl: "https://picsum.photos/seed/102/800/600",
      skills: ["Analyse", "Base de données", "UI/UX"]
    },
    {
      id: "2",
      title: "Infrastructure Réseau",
      description: "Audit et optimisation des infrastructures de communication pour une meilleure connectivité.",
      category: "Réseau",
      imageUrl: "https://picsum.photos/seed/101/800/600",
      skills: ["Sécurité", "Réseaux", "Maintenance"]
    }
  ],
  experiences: [
    {
      id: "e1",
      role: "Consultant Senior",
      company: "Indépendant / Expert",
      duration: "2018 - Présent",
      description: "Accompagnement stratégique pour la transformation numérique des organisations."
    }
  ]
};

export function usePortfolio() {
  const [data, setData] = useState<PortfolioData | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('eliteprofil_data');
    if (saved) {
      try {
        setData(JSON.parse(saved));
      } catch (e) {
        setData(DEFAULT_DATA);
      }
    } else {
      setData(DEFAULT_DATA);
    }
  }, []);

  const updateData = (newData: PortfolioData) => {
    setData(newData);
    localStorage.setItem('eliteprofil_data', JSON.stringify(newData));
  };

  return { data, updateData };
}

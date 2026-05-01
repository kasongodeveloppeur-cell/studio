
'use client';

import { useState } from 'react';

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  skills: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  deliveryTime: string;
  imageUrl?: string;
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
  email: string;
  tagline: string;
  bio: string;
  skills: string[];
  projects: Project[];
  experiences: Experience[];
}

export const USER_PROFILE = {
  name: "KASONGO MBAYO REHEMA",
  gender: "Masculin",
  role: "Ingénieur en Programmation Mobile, Web & Réseau",
  tagline: "Expert Solutions Numériques, Architecture Système & Réseaux",
  email: "paparehemakasongo@gmail.com",
  phoneNumbers: ["+243992623141", "+243843557627"],
  whatsapp: "243992623141",
  bio: "Ingénieur passionné avec une expertise approfondie dans le développement d'applications mobiles natives, de plateformes web complexes et la gestion d'infrastructures réseaux résilientes. Certifié et prêt à transformer vos défis techniques en succès business."
};

export function usePortfolio() {
  const [data, setData] = useState<PortfolioData>({
    name: USER_PROFILE.name,
    email: USER_PROFILE.email,
    tagline: USER_PROFILE.tagline,
    bio: USER_PROFILE.bio,
    skills: ["React", "Next.js", "Firebase", "Flutter", "Android Native", "Network Admin", "Node.js"],
    projects: [],
    experiences: [
      {
        id: '1',
        role: "Ingénieur Senior",
        company: "Freelance",
        duration: "2020 - Présent",
        description: "Développement de solutions sur mesure pour clients internationaux."
      }
    ]
  });

  const updateData = (newData: PortfolioData) => {
    setData(newData);
  };

  return { data, updateData };
}

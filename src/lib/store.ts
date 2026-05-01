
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
  tagline: "Expert Solutions Numériques & Architecture Système",
  email: "paparehemakasongo@gmail.com",
  phoneNumbers: ["+243992623141", "+243843557627"],
  whatsapp: "243992623141"
};

export function usePortfolio() {
  const [data, setData] = useState<PortfolioData>({
    name: USER_PROFILE.name,
    email: USER_PROFILE.email,
    tagline: USER_PROFILE.tagline,
    bio: "Ingénieur passionné par le développement de solutions innovantes.",
    skills: ["React", "Next.js", "Firebase", "Node.js", "Flutter"],
    projects: [],
    experiences: []
  });

  const updateData = (newData: PortfolioData) => {
    setData(newData);
    // Optionnel: Sauvegarde locale ou Firestore ici
  };

  return { data, updateData };
}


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
  skills: string[];
  projects: Project[];
  experiences: Experience[];
}

const DEFAULT_DATA: PortfolioData = {
  name: "Alex Rivera",
  tagline: "Full-Stack Architect & Design Enthusiast",
  bio: "I build high-performance web applications with a focus on user experience and scalable architecture. Passionate about AI and the future of technology.",
  email: "alex.rivera@eliteprofil.com",
  skills: ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS", "PostgreSQL"],
  projects: [
    {
      id: "1",
      title: "FinTech Dashboard",
      description: "A comprehensive financial analytics dashboard for small to medium-sized businesses, featuring real-time data visualization.",
      category: "Web Application",
      imageUrl: "https://picsum.photos/seed/102/800/600",
      skills: ["React", "D3.js", "Tailwind"]
    },
    {
      id: "2",
      title: "E-commerce Engine",
      description: "Custom headless e-commerce solution built with high performance and SEO in mind.",
      category: "E-commerce",
      imageUrl: "https://picsum.photos/seed/101/800/600",
      skills: ["Next.js", "Stripe", "Prisma"]
    }
  ],
  experiences: [
    {
      id: "e1",
      role: "Senior Software Engineer",
      company: "TechScale Solutions",
      duration: "2021 - Present",
      description: "Leading the frontend team in developing modular, accessible components."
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

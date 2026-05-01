
'use client';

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

export interface Order {
  id: string;
  clientName: string;
  clientEmail: string;
  serviceId: string;
  serviceTitle: string;
  budget: number;
  message: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  createdAt: any;
}

export interface Certificate {
  id: string;
  title: string;
  platform: string;
  issueDate: string;
  imageUrl?: string;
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

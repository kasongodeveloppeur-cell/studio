
'use client';

import { useFirestore, useCollection } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { 
  Card, CardContent, CardHeader, CardTitle 
} from '@/components/ui/card';
import { 
  Briefcase, 
  ShoppingCart, 
  MessageSquare, 
  TrendingUp,
  Clock
} from 'lucide-react';
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent 
} from '@/components/ui/chart';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';

export default function AdminDashboard() {
  const db = useFirestore();
  const { data: orders } = useCollection(db ? collection(db, 'orders') : null);
  const { data: projects } = useCollection(db ? collection(db, 'projects') : null);
  const { data: services } = useCollection(db ? collection(db, 'services') : null);

  const stats = [
    { title: 'Projets', value: projects?.length || 0, icon: Briefcase, color: 'text-blue-500' },
    { title: 'Commandes', value: orders?.length || 0, icon: ShoppingCart, color: 'text-green-500' },
    { title: 'Services', value: services?.length || 0, icon:TrendingUp, color: 'text-purple-500' },
    { title: 'Revenus (Est.)', value: orders?.reduce((acc, o: any) => acc + (o.budget || 0), 0) + '$', icon: TrendingUp, color: 'text-emerald-500' },
  ];

  const recentOrders = orders?.slice(0, 5) || [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Bienvenue dans votre centre de gestion freelance.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Activités Récentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.length > 0 ? recentOrders.map((order: any) => (
                <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/30 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <ShoppingCart className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{order.clientName}</p>
                      <p className="text-sm text-muted-foreground">{order.serviceTitle}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{order.budget}$</p>
                    <span className={`text-[10px] uppercase px-2 py-0.5 rounded-full ${
                      order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              )) : (
                <p className="text-center py-8 text-muted-foreground italic">Aucune commande récente.</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Statut Business</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
             <div className="w-24 h-24 rounded-full border-8 border-primary border-t-muted animate-spin-slow mb-4" />
             <p className="font-medium">Optimisation en cours</p>
             <p className="text-sm text-muted-foreground">Vos services sont actifs sur le portfolio.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

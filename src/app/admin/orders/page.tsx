'use client';

import { useFirestore, useCollection } from '@/firebase';
import { collection, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ShoppingCart, Mail, MessageSquare, DollarSign } from 'lucide-react';

export default function OrdersAdmin() {
  const db = useFirestore();
  const { data: orders, loading } = useCollection(db ? collection(db, 'orders') : null);

  const updateStatus = (id: string, status: string) => {
    if (!db) return;
    const docRef = doc(db, 'orders', id);
    updateDoc(docRef, { status, updatedAt: serverTimestamp() })
      .catch(async () => {
        errorEmitter.emit('permission-error', new FirestorePermissionError({
          path: docRef.path,
          operation: 'update',
          requestResourceData: { status },
        }));
      });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Commandes & Demandes</h1>
        <p className="text-muted-foreground">Suivez vos opportunités business.</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {orders?.map((order: any) => (
          <Card key={order.id} className="overflow-hidden">
            <CardHeader className="bg-muted/30 pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <ShoppingCart className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{order.serviceTitle}</CardTitle>
                    <p className="text-sm text-muted-foreground">Par {order.clientName}</p>
                  </div>
                </div>
                <Select defaultValue={order.status} onValueChange={(val) => updateStatus(order.id, val)}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">En attente</SelectItem>
                    <SelectItem value="in-progress">En cours</SelectItem>
                    <SelectItem value="completed">Terminée</SelectItem>
                    <SelectItem value="cancelled">Annulée</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span className="font-medium">{order.clientEmail}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <DollarSign className="w-4 h-4 text-emerald-500" />
                  <span className="font-bold">Budget: {order.budget}$</span>
                </div>
                <Badge className={getStatusColor(order.status)} variant="outline">
                  {order.status.toUpperCase()}
                </Badge>
              </div>
              <div className="md:col-span-2 space-y-2">
                <div className="flex items-start gap-2">
                  <MessageSquare className="w-4 h-4 text-muted-foreground mt-1" />
                  <p className="text-sm italic text-slate-600">"{order.message}"</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {loading && <p className="text-center py-12">Chargement des commandes...</p>}
        {orders?.length === 0 && <p className="text-center py-12 text-muted-foreground italic">Aucune commande pour le moment.</p>}
      </div>
    </div>
  );
}

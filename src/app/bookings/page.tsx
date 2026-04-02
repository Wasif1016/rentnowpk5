import React from "react";
import { Header } from "@/components/layout/header";

export default function BookingsPage() {
  return (
    <div className="min-h-screen bg-muted/30 font-body">
      <Header />
      <div className="max-w-4xl mx-auto px-6 py-20 text-center space-y-12">
        <h1 className="text-4xl font-headline font-bold">My Bookings</h1>
        <div className="bg-white p-16 rounded-3xl border border-muted text-muted-foreground italic flex flex-col items-center gap-4">
             <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center opacity-30">📅</div>
             <p>No active bookings found. Explore our fleet and start your next adventure today.</p>
             <button className="bg-primary text-on-primary font-bold px-8 h-12 rounded-xl mt-4">Start Exploring</button>
        </div>
      </div>
    </div>
  );
}

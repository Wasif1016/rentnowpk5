import React from "react";
import { Header } from "@/components/layout/header";

export default function SafetyPage() {
  return (
    <div className="min-h-screen bg-muted/30 font-body">
      <Header />
      <div className="max-w-4xl mx-auto px-6 py-20 space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-headline font-bold text-primary tracking-tight">Your Safety is Our Priority</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">RentNowPK is built on trust. Learn how we keep our community secure across Pakistan.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-border/40 space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary font-bold text-2xl">01</div>
                <h3 className="text-2xl font-headline font-bold">Verified Hosts</h3>
                <p className="text-muted-foreground leading-relaxed">Every host on RentNowPK undergoes a rigorous identity verification process including CNIC and video portraits.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-border/40 space-y-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary font-bold text-2xl">02</div>
                <h3 className="text-2xl font-headline font-bold">Secure Escrow</h3>
                <p className="text-muted-foreground leading-relaxed">Your payments are held securely and only released to the host after your rental period begins successfully.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-border/40 space-y-4">
                <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-600 font-bold text-2xl">03</div>
                <h3 className="text-2xl font-headline font-bold">Roadside Assistance</h3>
                <p className="text-muted-foreground leading-relaxed">24/7 nationwide roadside assistance is available for every booking in case of emergencies.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-border/40 space-y-4">
                <div className="w-12 h-12 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-600 font-bold text-2xl">04</div>
                <h3 className="text-2xl font-headline font-bold">50-Point Inspection</h3>
                <p className="text-muted-foreground leading-relaxed">Vehicles are regularly inspected for safety and performance to ensure a smooth journey.</p>
            </div>
        </div>
      </div>
    </div>
  );
}

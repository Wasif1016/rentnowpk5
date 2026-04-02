"use client";

import React from "react";
import VendorDashboardLayout from "@/components/dashboard/vendor-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Car, DollarSign, Users, ArrowUpRight, ShieldCheck, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function VendorDashboard() {
  // Mocking verification status for this demo phase
  const isVerified = false;

  return (
    <VendorDashboardLayout isVerified={isVerified}>
      <div className="space-y-10">
        {/* Header Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: "Active Fleet", value: "0", icon: Car, color: "bg-primary/10 text-primary" },
            { label: "Pending Bookings", value: "0", icon: Users, color: "bg-blue-500/10 text-blue-600" },
            { label: "Total Earnings", value: "Rs. 0", icon: DollarSign, color: "bg-green-500/10 text-green-600" },
            { label: "Identity Status", value: isVerified ? "Verified" : "Pending", icon: ShieldCheck, color: isVerified ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive" },
          ].map((stat, i) => (
            <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", stat.color)}>
                    <stat.icon size={20} />
                  </div>
                  <ArrowUpRight className="text-muted-foreground w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                  <h3 className="text-3xl font-headline font-bold leading-none">{stat.value}</h3>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Action Call for First Listing */}
        <div className="bg-white rounded-3xl p-20 border border-dashed border-muted text-center space-y-8 shadow-none group hover:border-primary/30 transition-all">
          <div className="w-24 h-24 bg-primary/5 rounded-[40px] flex items-center justify-center mx-auto group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-sm border border-primary/10">
            <Plus className="text-primary w-12 h-12" />
          </div>
          <div className="space-y-4 max-w-sm mx-auto">
            <h2 className="text-3xl font-headline font-bold">List Your First Vehicle</h2>
            <p className="text-muted-foreground">Get started by adding your first car to the marketplace. Earn recurring revenue from your idle assets.</p>
          </div>
          <Button className="h-14 px-10 text-lg font-bold shadow-lg" asChild>
            <a href="/vendor/add-vehicle">Add Vehicle Now</a>
          </Button>
        </div>

        {/* Demo Fleet Card (Empty State but styled) */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-headline font-bold tracking-tight">Your Marketplace Fleet</h3>
            <Button variant="ghost" className="text-primary font-bold">View History</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 opacity-40">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="border-none shadow-sm overflow-hidden blur-[1px]">
                <div className="aspect-video bg-muted" />
                <CardContent className="p-6 space-y-4">
                  <div className="h-6 w-3/4 bg-muted rounded-lg" />
                  <div className="h-4 w-1/2 bg-muted rounded-lg" />
                  <div className="flex justify-between pt-4">
                    <div className="h-8 w-1/4 bg-muted rounded-lg" />
                    <div className="h-8 w-1/4 bg-muted rounded-lg" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </VendorDashboardLayout>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}

import React, { Suspense } from "react";
import { Header } from "@/components/layout/header";
import { getVehicleById } from "@/lib/actions/vehicles";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Car, 
  MapPin, 
  Settings, 
  Fuel, 
  Users, 
  ShieldCheck, 
  Star, 
  Calendar, 
  ChevronLeft,
  Share2,
  Heart,
  Briefcase,
  CheckCircle2,
  Info,
  Loader2
} from "lucide-react";
import Link from "next/link";
import { BookingModal } from "@/components/vehicles/booking-modal";
import { notFound } from "next/navigation";

interface VehiclePageProps {
  params: Promise<{ id: string }>;
}

export default async function VehicleDetailPage({ params }: VehiclePageProps) {
  const { id } = await params;
  const result = await getVehicleById(id);

  if (!result) {
    notFound();
  }

  const vehicle = result;

  return (
    <div className="min-h-screen bg-white font-body">
      <Header />
      
      <Suspense fallback={
         <div className="flex items-center justify-center min-h-[60vh]">
            <Loader2 className="animate-spin text-primary size-10" />
         </div>
      }>
         <main className="max-w-screen-2xl mx-auto px-6 py-12 space-y-12">
            {/* ... rest of content ... */}
        {/* Navigation & Actions */}
        <div className="flex items-center justify-between">
           <Button variant="ghost" asChild className="rounded-xl group font-bold">
              <Link href="/explore">
                 <ChevronLeft className="mr-2 size-4 group-hover:-translate-x-1 transition-transform" />
                 Back to Explore
              </Link>
           </Button>
           <div className="flex items-center gap-3">
              <Button variant="outline" size="icon" className="rounded-xl border-border/50 text-muted-foreground hover:text-primary transition-colors">
                 <Share2 size={18} />
              </Button>
              <Button variant="outline" size="icon" className="rounded-xl border-border/50 text-muted-foreground hover:text-destructive transition-colors">
                 <Heart size={18} />
              </Button>
           </div>
        </div>

        {/* Gallery Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[500px] md:h-[600px]">
           <div className="lg:col-span-8 rounded-[40px] overflow-hidden group shadow-2xl relative">
              <img 
                src={vehicle.mainImageUrl || "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2"} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[3000ms]" 
                alt={vehicle.make}
              />
              <div className="absolute top-8 left-8 flex gap-3">
                 <Badge className="bg-white/90 backdrop-blur-md text-primary px-4 py-1.5 font-bold shadow-xl border-none">Premium Choice</Badge>
              </div>
           </div>
           <div className="lg:col-span-4 hidden lg:grid grid-rows-2 gap-8">
              <div className="rounded-[40px] overflow-hidden shadow-lg group">
                <img 
                  src={(vehicle.images && vehicle.images[0]) || "https://images.unsplash.com/photo-1503376780353-7e6692767b70"} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2000ms]" 
                  alt="Side view" 
                />
              </div>
              <div className="rounded-[40px] overflow-hidden shadow-lg group relative">
                <img 
                  src={(vehicle.images && vehicle.images[1]) || "https://images.unsplash.com/photo-1494976388531-d1058494cdd8"} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2000ms]" 
                  alt="Interior" 
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <Button variant="outline" className="text-white border-white hover:bg-white hover:text-black font-bold h-12 rounded-2xl">
                      View All Photos
                   </Button>
                </div>
              </div>
           </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
           {/* Detailed Information */}
           <div className="lg:col-span-8 space-y-12">
              <div className="space-y-4">
                 <div className="flex items-center gap-3">
                    <Badge variant="secondary" className="px-3 py-1 font-bold text-xs bg-primary/5 text-primary border-primary/10">Year {vehicle.year}</Badge>
                    <Badge variant="outline" className="px-3 py-1 font-bold text-xs text-muted-foreground border-border/50">{vehicle.type}</Badge>
                 </div>
                 <h1 className="text-5xl md:text-6xl font-headline font-extrabold tracking-tight">
                    {vehicle.make} <span className="text-primary">{vehicle.model}</span>
                 </h1>
                 <p className="text-lg text-muted-foreground flex items-center gap-2 font-medium">
                    <MapPin className="text-primary size-5" />
                    Available in {vehicle.city}, PK • <span className="underline cursor-pointer">{vehicle.agencyName} Verified Host</span>
                 </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                 {[
                    { icon: Settings, label: "Transmission", value: vehicle.transmission },
                    { icon: Fuel, label: "Fuel Type", value: vehicle.fuelType },
                    { icon: Users, label: "Capacity", value: "5 Seats" },
                    { icon: Briefcase, label: "Cargo", value: "2 Large Bags" }
                 ].map((spec, i) => (
                    <div key={i} className="p-6 bg-muted/40 rounded-3xl border border-muted/20 space-y-3 shadow-none hover:shadow-lg transition-all group">
                       <spec.icon className="text-primary group-hover:scale-110 transition-transform" />
                       <div className="space-y-0.5">
                          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{spec.label}</p>
                          <p className="text-lg font-bold">{spec.value}</p>
                       </div>
                    </div>
                 ))}
              </div>

              <div className="space-y-6">
                 <h3 className="text-2xl font-headline font-bold">About this vehicle</h3>
                 <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
                    {vehicle.description || `Experience the ultimate comfort and performance with this ${vehicle.make} ${vehicle.model}. Perfect for the roads of ${vehicle.city}, whether you're navigating urban streets or heading out for a weekend getaway. Every vehicle listed on RentNowPK is meticulously maintained and verified for your peace of mind.`}
                 </p>
              </div>

              <div className="space-y-8">
                 <h3 className="text-2xl font-headline font-bold">Key Technical Details</h3>
                 <div className="grid md:grid-cols-2 gap-8">
                    {[
                       { label: "Horsepower", value: "250 hp" },
                       { label: "Engine", value: "2.0L Turbo" },
                       { label: "0-100 km/h", value: "6.5 Seconds" },
                       { label: "Drive Type", value: "All-Wheel Drive" }
                    ].map((tech, i) => (
                       <div key={i} className="flex justify-between items-center py-4 border-b border-border/40">
                          <span className="text-muted-foreground font-medium">{tech.label}</span>
                          <span className="font-extrabold text-primary">{tech.value}</span>
                       </div>
                    ))}
                 </div>
              </div>
           </div>

           {/* Booking Sidebar */}
           <div className="lg:col-span-4 relative">
              <div className="sticky top-12">
                 <Card className="rounded-[40px] shadow-3xl border-border/40 overflow-hidden bg-white/90 backdrop-blur-3xl">
                    <div className="bg-primary/5 p-10 space-y-2 border-b border-primary/20">
                       <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-[0.2em]">Monthly Rate Available</p>
                       <div className="flex items-baseline gap-2">
                          <span className="text-5xl font-black text-primary">Rs. {parseInt(vehicle.dailyRate).toLocaleString()}</span>
                          <span className="text-lg font-bold text-muted-foreground">/ day</span>
                       </div>
                    </div>
                    <CardContent className="p-10 space-y-10">
                       <div className="space-y-4">
                          <div className="flex items-center gap-4 text-sm font-bold text-muted-foreground">
                             <CheckCircle2 className="text-primary size-5" />
                             Free pickup at {vehicle.city}
                          </div>
                          <div className="flex items-center gap-4 text-sm font-bold text-muted-foreground">
                             <CheckCircle2 className="text-primary size-5" />
                             Insurance coverage included
                          </div>
                          <div className="flex items-center gap-4 text-sm font-bold text-muted-foreground">
                             <CheckCircle2 className="text-primary size-5" />
                             24/7 Roadside support in PK
                          </div>
                       </div>
                       
                       <div className="space-y-4">
                          <BookingModal vehicle={{ id: vehicle.id, make: vehicle.make, model: vehicle.model, dailyRate: vehicle.dailyRate }} />
                          <p className="text-center text-[10px] font-bold text-muted-foreground/60 tracking-widest uppercase">Escrow Protection Guaranteed</p>
                       </div>
                    </CardContent>
                    <Separator className="bg-muted opacity-50" />
                    <div className="p-8 bg-muted/20 flex items-center justify-between">
                       <div className="flex items-center gap-3">
                          <img 
                            src="https://ui-avatars.com/api/?name=Wasif+Nawaz&background=0066FF&color=fff" 
                            className="size-10 rounded-xl" 
                            alt="Agency"
                          />
                          <div>
                             <p className="text-[10px] font-bold text-muted-foreground uppercase">Agency Contact</p>
                             <p className="text-sm font-extrabold">{vehicle.agencyName}</p>
                          </div>
                       </div>
                       <Button variant="ghost" size="icon" className="rounded-xl hover:bg-primary/10 hover:text-primary transition-all">
                          <Info size={18} />
                       </Button>
                    </div>
                 </Card>
                 
                 <div className="mt-10 p-8 rounded-[40px] bg-primary text-on-primary shadow-xl shadow-primary/20 space-y-4">
                    <div className="flex items-center gap-3">
                       <ShieldCheck className="text-on-primary size-8" />
                       <h4 className="text-2xl font-headline font-bold italic">Rent with Trust</h4>
                    </div>
                    <p className="text-sm leading-relaxed text-on-primary/80">Every host in our network is 100% verified. We handle all paperwork and security for your peace of mind.</p>
                 </div>
              </div>
           </div>
        </div>
         </main>
      </Suspense>
    </div>
  );
}

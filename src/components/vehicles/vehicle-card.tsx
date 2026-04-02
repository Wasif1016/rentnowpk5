import React from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Car, MapPin, Settings, Fuel, Users, Star, ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface VehicleCardProps {
  vehicle: {
    id: string;
    make: string;
    model: string;
    year: number;
    type: string;
    dailyRate: string;
    transmission: string | null;
    fuelType: string | null;
    mainImageUrl: string | null;
    city: string;
  };
  agencyName: string;
}

export function VehicleCard({ vehicle, agencyName }: VehicleCardProps) {
  return (
    <Card className="group overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-500 shadow-sm hover:shadow-2xl hover:-translate-y-1 bg-white flex flex-col h-full">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={vehicle.mainImageUrl || "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80"}
          alt={`${vehicle.make} ${vehicle.model}`}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2000ms]"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <Badge className="bg-white/90 backdrop-blur-md text-primary font-bold shadow-sm border-none">
            {vehicle.type}
          </Badge>
          {parseFloat(vehicle.dailyRate) < 10000 && (
             <Badge className="bg-secondary text-on-secondary font-bold shadow-sm border-none">
               Best Value
             </Badge>
          )}
        </div>
        <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-primary flex items-center gap-1.5 shadow-sm border border-primary/10">
           <Star className="fill-primary size-3" />
           4.9 (24)
        </div>
      </div>

      <CardContent className="p-6 flex-1 space-y-4">
        <div className="space-y-1">
          <div className="flex justify-between items-start">
            <h3 className="text-xl font-headline font-bold truncate group-hover:text-primary transition-colors">
              {vehicle.make} {vehicle.model}
            </h3>
            <span className="text-xs font-bold text-muted-foreground">{vehicle.year}</span>
          </div>
          <p className="text-xs text-muted-foreground flex items-center gap-1 font-medium">
             <MapPin size={12} className="text-primary" />
             {vehicle.city}, PK • <span className="text-primary/70">{agencyName}</span>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 pb-2 border-b border-border/50">
           <div className="flex items-center gap-2 text-xs text-muted-foreground font-semibold bg-muted/30 p-2 rounded-lg">
              <Settings size={14} className="text-primary" />
              {vehicle.transmission}
           </div>
           <div className="flex items-center gap-2 text-xs text-muted-foreground font-semibold bg-muted/30 p-2 rounded-lg">
              <Fuel size={14} className="text-primary" />
              {vehicle.fuelType}
           </div>
        </div>

        <div className="flex justify-between items-end pt-2">
           <div>
              <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest mb-0.5">Starting From</p>
              <p className="text-2xl font-black text-primary">Rs. {parseInt(vehicle.dailyRate).toLocaleString()}<span className="text-xs text-muted-foreground/60 font-medium ml-1">/ day</span></p>
           </div>
           <Button asChild size="sm" className="rounded-xl font-bold gap-2 group/btn">
              <Link href={`/vehicle/${vehicle.id}`}>
                 View
                 <ArrowRight className="size-4 group-hover/btn:translate-x-1 transition-transform" />
              </Link>
           </Button>
        </div>
      </CardContent>
    </Card>
  );
}

import React, { Suspense } from "react";
import { Header } from "@/components/layout/header";
import { getFilteredVehicles } from "@/lib/actions/vehicles";
import { VehicleCard } from "@/components/vehicles/vehicle-card";
import { FilterSidebar } from "@/components/vehicles/filter-sidebar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Car, Search, FilterX, Loader2 } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ExplorePageProps {
  searchParams: Promise<{
    city?: string;
    type?: string;
    minPrice?: string;
    maxPrice?: string;
    transmission?: string;
    fuelType?: string;
    search?: string;
  }>;
}

export default async function ExplorePage({ searchParams }: ExplorePageProps) {
  const params = await searchParams;
  
  const filters = {
    city: params.city,
    type: params.type,
    minPrice: params.minPrice ? parseInt(params.minPrice) : undefined,
    maxPrice: params.maxPrice ? parseInt(params.maxPrice) : undefined,
    transmission: params.transmission,
    fuelType: params.fuelType,
    search: params.search,
  };

  const results = await getFilteredVehicles(filters);

  return (
    <div className="min-h-screen bg-muted/30 font-body">
      <Header />
      
      <Suspense fallback={
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="animate-spin text-primary size-10" />
        </div>
      }>
        <div className="max-w-screen-2xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-12">
          {/* Sidebar */}
          <aside className="w-full lg:w-80 flex-shrink-0 animate-in slide-in-from-left-5 duration-700">
             <div className="sticky top-32">
                <FilterSidebar />
             </div>
          </aside>

          {/* Main Feed */}
          <main className="flex-1 space-y-10 animate-in fade-in duration-700">
            <div className="flex flex-col md:flex-row items-baseline justify-between gap-4">
               <div className="space-y-1">
                  <h1 className="text-4xl font-headline font-bold tracking-tight">Available Fleets</h1>
                  <p className="text-muted-foreground flex items-center gap-2">
                     {results.length} vehicles found across Pakistan 
                     <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 font-bold px-3">
                        {params.city || "All Cities"}
                     </Badge>
                  </p>
               </div>
               
               {/* Simple sort badge/placeholder */}
               <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-widest bg-muted rounded-full px-4 py-2">
                  <span>Sort by:</span>
                  <span className="text-primary cursor-pointer hover:underline underline-offset-4">Newest First</span>
               </div>
            </div>

            <Separator className="bg-border/40" />

            {results.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {results.map((vehicle) => (
                  <VehicleCard 
                    key={vehicle.id} 
                    vehicle={vehicle} 
                    agencyName={vehicle.agencyName} 
                  />
                ))}
              </div>
            ) : (
              <div className="py-32 flex flex-col items-center justify-center text-center space-y-6 bg-white/50 rounded-[40px] border border-dashed border-muted/50">
                 <div className="w-20 h-20 bg-muted/50 rounded-full flex items-center justify-center text-muted-foreground opacity-30 scale-125">
                    <FilterX size={40} strokeWidth={1.5} />
                 </div>
                 <div className="space-y-2">
                    <h3 className="text-2xl font-headline font-bold italic text-muted-foreground/60">No matching vehicles...</h3>
                    <p className="text-muted-foreground max-w-xs mx-auto">Try adjusting your filters or checking a different city for better results.</p>
                 </div>
              </div>
            )}
          </main>
        </div>
      </Suspense>
    </div>
  );
}

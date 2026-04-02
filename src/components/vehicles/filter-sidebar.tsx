"use client";

import React, { useEffect, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Search, MapPin, Car, Fuel, Settings, RotateCw, Filter, SlidersHorizontal } from "lucide-react";
import { debounce } from "lodash";
import { cn } from "@/lib/utils";

const CITIES = ["All Cities", "Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar", "Quetta", "Sialkot"];
const TYPES = ["All Types", "Sedan", "SUV", "Hatchback", "Luxury", "Crossover", "Van"];

export function FilterSidebar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const [localFilters, setLocalFilters] = useState({
    city: searchParams.get("city") || "All Cities",
    type: searchParams.get("type") || "All Types",
    minPrice: parseInt(searchParams.get("minPrice") || "0"),
    maxPrice: parseInt(searchParams.get("maxPrice") || "100000"),
    transmission: searchParams.get("transmission") || "Any",
    fuelType: searchParams.get("fuelType") || "Any",
    search: searchParams.get("search") || "",
  });

  const updateFilters = (newFilters: any) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value && value !== "All Cities" && value !== "All Types" && value !== "Any" && value !== "" && value !== 0 && value !== 100000) {
        params.set(key, value.toString());
      } else {
        params.delete(key);
      }
    });

    startTransition(() => {
      router.push(`/explore?${params.toString()}`, { scroll: false });
    });
  };

  const handleSearchChange = debounce((val: string) => {
    updateFilters({ ...localFilters, search: val });
  }, 500);

  const clearFilters = () => {
    setLocalFilters({
      city: "All Cities",
      type: "All Types",
      minPrice: 0,
      maxPrice: 100000,
      transmission: "Any",
      fuelType: "Any",
      search: "",
    });
    router.push("/explore");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xl font-headline font-bold flex items-center gap-2">
          <SlidersHorizontal size={20} className="text-primary" />
          Filter Cars
        </h3>
        <Button variant="ghost" size="sm" onClick={clearFilters} className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
          <RotateCw size={12} className="mr-1.5" />
          Reset
        </Button>
      </div>

      <div className="space-y-6">
        {/* Search */}
        <div className="space-y-3">
          <Label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground">Free Search</Label>
          <div className="relative group">
            <Input 
              placeholder="Search make or model..." 
              className="h-12 bg-white/50 border-border rounded-xl pl-10 focus-visible:ring-primary/10 transition-all group-focus-within:border-primary/30"
              defaultValue={localFilters.search}
              onChange={(e) => {
                setLocalFilters(prev => ({ ...prev, search: e.target.value }));
                handleSearchChange(e.target.value);
              }}
            />
            <Search className="absolute left-3.5 top-4 text-muted-foreground group-focus-within:text-primary transition-colors" size={16} />
          </div>
        </div>

        {/* City Filter */}
        <div className="space-y-3">
          <Label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground">Select City</Label>
          <Select 
            value={localFilters.city} 
            onValueChange={(val) => {
              setLocalFilters(prev => ({ ...prev, city: val }));
              updateFilters({ ...localFilters, city: val });
            }}
          >
            <SelectTrigger className="h-12 bg-white/50 border-border rounded-xl focus:ring-primary/10 border-none shadow-sm">
              <SelectValue placeholder="City" />
            </SelectTrigger>
            <SelectContent className="rounded-xl border-border/50">
              {CITIES.map(c => <SelectItem key={c} value={c} className="font-medium">{c}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        {/* Type Filter */}
        <div className="space-y-3">
          <Label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground">Vehicle Type</Label>
          <Select 
            value={localFilters.type} 
            onValueChange={(val) => {
              setLocalFilters(prev => ({ ...prev, type: val }));
              updateFilters({ ...localFilters, type: val });
            }}
          >
            <SelectTrigger className="h-12 bg-white/50 border-border rounded-xl focus:ring-primary/10 border-none shadow-sm">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent className="rounded-xl border-border/50">
              {TYPES.map(t => <SelectItem key={t} value={t} className="font-medium">{t}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        {/* Price Range */}
        <div className="space-y-6 pt-4">
          <div className="flex justify-between items-center">
            <Label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground">Daily Price (PKR)</Label>
            <span className="text-xs font-bold text-primary bg-primary/5 px-2 py-0.5 rounded-full border border-primary/10">
              Rs. {localFilters.maxPrice.toLocaleString()}
            </span>
          </div>
          <Slider
            defaultValue={[localFilters.maxPrice]}
            max={100000}
            step={1000}
            onValueChange={(val) => {
              setLocalFilters(prev => ({ ...prev, maxPrice: val[0] }));
            }}
            onValueCommit={(val) => {
              updateFilters({ ...localFilters, maxPrice: val[0] });
            }}
            className="py-4"
          />
          <div className="flex justify-between text-[10px] font-bold text-muted-foreground/50 tracking-widest px-1">
             <span>MIN</span>
             <span>MAX</span>
          </div>
        </div>

        {/* Transmission & Fuel */}
        <Accordion type="single" collapsible className="w-full">
           <AccordionItem value="item-1" className="border-none">
              <AccordionTrigger className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground hover:no-underline py-4 group">
                 Additional Specs
              </AccordionTrigger>
              <AccordionContent className="space-y-6 pt-2 pb-6">
                 <div className="space-y-3">
                    <Label className="text-[10px] font-bold text-muted-foreground">Transmission</Label>
                    <div className="flex flex-wrap gap-2">
                       {["Any", "Automatic", "Manual"].map(t => (
                          <Button 
                            key={t}
                            type="button"
                            variant={localFilters.transmission === t ? "default" : "outline"}
                            size="sm"
                            className={cn("h-8 px-4 rounded-full text-[10px] font-bold tracking-widest", localFilters.transmission !== t && "border-border/50 text-muted-foreground")}
                            onClick={() => {
                              setLocalFilters(prev => ({ ...prev, transmission: t }));
                              updateFilters({ ...localFilters, transmission: t });
                            }}
                          >
                             {t}
                          </Button>
                       ))}
                    </div>
                 </div>
                 <div className="space-y-3">
                    <Label className="text-[10px] font-bold text-muted-foreground">Fuel Type</Label>
                    <div className="flex flex-wrap gap-2">
                       {["Any", "Petrol", "Diesel", "Hybrid", "Electric"].map(f => (
                          <Button 
                            key={f}
                            type="button"
                            variant={localFilters.fuelType === f ? "default" : "outline"}
                            size="sm"
                            className={cn("h-8 px-4 rounded-full text-[10px] font-bold tracking-widest", localFilters.fuelType !== f && "border-border/50 text-muted-foreground")}
                            onClick={() => {
                              setLocalFilters(prev => ({ ...prev, fuelType: f }));
                              updateFilters({ ...localFilters, fuelType: f });
                            }}
                          >
                             {f}
                          </Button>
                       ))}
                    </div>
                 </div>
              </AccordionContent>
           </AccordionItem>
        </Accordion>
      </div>

      {isPending && (
         <div className="pt-4 flex items-center justify-center gap-2 text-primary font-bold text-[10px] animate-pulse">
            <LoaderCw className="animate-spin size-3" />
            UPDATING RESULTS...
         </div>
      )}
    </div>
  );
}

function LoaderCw(props: any) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  );
}

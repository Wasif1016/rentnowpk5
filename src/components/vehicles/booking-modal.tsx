"use client";

import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { CalendarIcon, MapPin, ShieldCheck, CheckCircle2, Loader2, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Autocomplete from "react-google-autocomplete";
import { useRouter } from "next/navigation";

interface BookingModalProps {
  vehicle: {
    id: string;
    make: string;
    model: string;
    dailyRate: string;
  };
}

export function BookingModal({ vehicle }: BookingModalProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [location, setLocation] = useState("");
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Real implementation would call a server action to create a booking
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
         router.push("/bookings");
      }, 2000);
    }, 1500);
  };

  const calculateTotal = () => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
    return diffDays * parseFloat(vehicle.dailyRate);
  };

  return (
    <Dialog onOpenChange={(open) => !open && setSuccess(false)}>
      <DialogTrigger asChild>
        <Button size="lg" className="h-14 px-10 text-lg font-bold shadow-xl shadow-primary/20 w-full md:w-fit rounded-2xl group transition-all active:scale-95">
          Check Availability
          <CalendarIcon className="ml-2 group-hover:rotate-12 transition-transform" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden border-none shadow-2xl rounded-3xl">
        {success ? (
          <div className="p-12 text-center space-y-6 animate-in zoom-in-95 duration-500">
             <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto text-green-600 scale-125">
                <CheckCircle2 size={48} className="animate-bounce" />
             </div>
             <div className="space-y-2">
                <h2 className="text-3xl font-headline font-bold">Booking Request Sent!</h2>
                <p className="text-muted-foreground">The host will review your request and confirm shortly. Redirecting to your bookings...</p>
             </div>
          </div>
        ) : (
          <form onSubmit={handleBooking} className="flex flex-col">
            <DialogHeader className="p-10 pb-6 bg-primary/5 text-left">
              <div className="flex items-center gap-2 mb-2">
                 <Badge variant="outline" className="bg-white/50 text-primary border-primary/20 font-bold">Step 1 of 2</Badge>
              </div>
              <DialogTitle className="text-3xl font-headline font-bold">Book {vehicle.make} {vehicle.model}</DialogTitle>
              <DialogDescription className="text-lg">Select your rental period and pickup location across Pakistan.</DialogDescription>
            </DialogHeader>

            <div className="p-10 space-y-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label htmlFor="start" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Start Date</Label>
                  <div className="relative">
                     <Input
                        id="start"
                        type="date"
                        required
                        className="h-12 bg-muted/30 border-none rounded-xl pl-10 focus-visible:ring-primary/20"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                     />
                     <CalendarIcon size={16} className="absolute left-3.5 top-4 text-primary" />
                  </div>
                </div>
                <div className="space-y-3">
                  <Label htmlFor="end" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">End Date</Label>
                  <div className="relative">
                     <Input
                        id="end"
                        type="date"
                        required
                        className="h-12 bg-muted/30 border-none rounded-xl pl-10 focus-visible:ring-primary/20"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                     />
                     <CalendarIcon size={16} className="absolute left-3.5 top-4 text-primary" />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="location" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Pickup Location</Label>
                <div className="relative group min-h-[3rem]">
                   {mounted ? (
                      <Autocomplete
                         apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}
                         onPlaceSelected={(place) => setLocation(typeof place === 'string' ? place : place.formatted_address || "")}
                         options={{
                           types: ["address"],
                           componentRestrictions: { country: "pk" },
                         }}
                         className="flex h-12 w-full rounded-xl border-none bg-muted/30 pl-10 pr-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
                         placeholder="e.g. DHA Phase 5, Lahore or Islamabad Airport"
                         required
                      />
                   ) : (
                      <div className="h-12 w-full bg-muted/30 rounded-xl animate-pulse flex items-center pl-10 text-muted-foreground/30 text-sm">
                         Loading map services...
                      </div>
                   )}
                   <MapPin size={16} className="absolute left-3.5 top-4 text-primary" />
                </div>
              </div>

              <div className="bg-primary/5 rounded-2xl p-6 space-y-2 border border-primary/10">
                 <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-muted-foreground">Estimated Total:</span>
                    <span className="text-2xl font-black text-primary">Rs. {calculateTotal().toLocaleString()}</span>
                 </div>
                 <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                    <Info size={10} /> Escrow protection included. Pay only after host acceptance.
                 </p>
              </div>

              <div className="flex items-start gap-3 opacity-70">
                 <ShieldCheck className="text-primary mt-0.5 shrink-0" size={18} />
                 <p className="text-xs leading-relaxed text-muted-foreground">Your booking is protected by RentNowPK's Security Guarantee. Hosts are required to confirm availability within 24 hours.</p>
              </div>
            </div>

            <DialogFooter className="p-10 pt-0">
               <Button type="submit" size="lg" className="w-full h-14 text-lg font-bold shadow-lg" disabled={loading}>
                  {loading ? <Loader2 className="animate-spin mr-2" /> : "Request Instant Booking"}
               </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

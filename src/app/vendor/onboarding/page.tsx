"use client";

import React, { useState } from "react";
import { 
  CreditCard, 
  Video, 
  ArrowRight, 
  ShieldCheck, 
  UploadCloud, 
  FileCheck, 
  CheckCircle2, 
  Loader2, 
  Car,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export default function VendorOnboardingPage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [idUrl, setIdUrl] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const router = useRouter();

  const handleIdUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    try {
      const url = await uploadToCloudinary(file);
      setIdUrl(url);
      setStep(2);
    } catch (err) {
      alert("ID upload failed. Check your Cloudinary configuration.");
    } finally {
      setLoading(false);
    }
  };

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    try {
      const url = await uploadToCloudinary(file);
      setVideoUrl(url);
      setStep(3);
    } catch (err) {
      alert("Video upload failed. Check your Cloudinary configuration.");
    } finally {
      setLoading(false);
    }
  };

  const completeOnboarding = () => {
    setLoading(true);
    // Here we'd call a server action to update the vendor's agency profile in DB
    setTimeout(() => {
      setLoading(false);
      router.push("/vendor/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center p-6 font-body">
      <div className="max-w-2xl w-full">
        {/* Progress Indicator */}
        <div className="flex items-center justify-between mb-8 px-4 opacity-70">
          {[1, 2, 3].map((s) => (
            <React.Fragment key={s}>
              <div className="flex items-center gap-2">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all",
                  step === s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground border border-border"
                )}>
                  {s < step ? <CheckCircle2 size={16} /> : s}
                </div>
                <span className={cn("text-xs font-bold uppercase tracking-widest hidden sm:block", step === s && "text-primary")}>
                  {s === 1 ? "Identity" : s === 2 ? "Introduction" : "Review"}
                </span>
              </div>
              {s < 3 && <ChevronRight className="text-muted-foreground" size={16} />}
            </React.Fragment>
          ))}
        </div>

        <Card className="shadow-2xl border-primary/10 overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-700">
          {step === 1 && (
            <>
              <CardHeader className="bg-primary/5 border-b border-primary/10 py-10 px-10">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary mb-6 shadow-sm border border-primary/10 rotate-3">
                  <CreditCard size={28} />
                </div>
                <CardTitle className="text-3xl font-headline font-bold">Identity Verification</CardTitle>
                <CardDescription className="text-lg">Upload a clear photo of your CNIC or Passport to verify your identity.</CardDescription>
              </CardHeader>
              <CardContent className="p-10 text-center space-y-8">
                <div className="border-4 border-dashed border-muted rounded-3xl p-16 hover:border-primary/30 transition-all group relative cursor-pointer overflow-hidden">
                  <Input type="file" onChange={handleIdUpload} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-20 h-20 bg-muted/50 rounded-full flex items-center justify-center text-muted-foreground group-hover:scale-110 group-hover:bg-primary/10 group-hover:text-primary transition-all">
                      {loading ? <Loader2 className="animate-spin w-10 h-10" /> : <UploadCloud className="w-10 h-10" />}
                    </div>
                    <p className="font-bold text-muted-foreground">Click or Drag Image Here</p>
                    <p className="text-xs text-muted-foreground/60">Supports JPG, PNG (Max 5MB)</p>
                  </div>
                </div>
                <Badge variant="outline" className="px-4 py-1.5 bg-primary/5 text-primary border-primary/20 flex items-center gap-2 mx-auto w-fit">
                  <ShieldCheck size={14} />
                  GDPR & PK-Trust Compliant
                </Badge>
              </CardContent>
            </>
          )}

          {step === 2 && (
            <>
              <CardHeader className="bg-primary/5 border-b border-primary/10 py-10 px-10">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary mb-6 shadow-sm border border-primary/10 -rotate-3">
                  <Video size={28} />
                </div>
                <CardTitle className="text-3xl font-headline font-bold">Video Portrait</CardTitle>
                <CardDescription className="text-lg">Record a 1-minute video confirming your name and the cars you're listing for RentNowPK.</CardDescription>
              </CardHeader>
              <CardContent className="p-10 text-center space-y-8">
                <div className="border-4 border-dashed border-muted rounded-3xl p-16 hover:border-primary/30 transition-all group relative cursor-pointer overflow-hidden">
                  <Input type="file" onChange={handleVideoUpload} accept="video/*" className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-20 h-20 bg-muted/50 rounded-full flex items-center justify-center text-muted-foreground group-hover:scale-110 group-hover:bg-primary/10 group-hover:text-primary transition-all">
                      {loading ? <Loader2 className="animate-spin w-10 h-10" /> : <Video className="w-10 h-10" />}
                    </div>
                    <p className="font-bold text-muted-foreground">Click or Drag Video Here</p>
                    <p className="text-xs text-muted-foreground/60">Supports MP4, MOV (Max 1 Minute)</p>
                  </div>
                </div>
              </CardContent>
            </>
          )}

          {step === 3 && (
            <>
              <CardHeader className="bg-primary/5 border-b border-primary/10 py-10 px-10">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary mb-6 shadow-sm border border-primary/10">
                  <FileCheck size={28} />
                </div>
                <CardTitle className="text-3xl font-headline font-bold">Review Application</CardTitle>
                <CardDescription className="text-lg">Double check your documents before submitting for review.</CardDescription>
              </CardHeader>
              <CardContent className="p-10 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <h5 className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">ID Document</h5>
                    <img src={idUrl!} className="rounded-2xl border aspect-video object-cover" />
                  </div>
                  <div className="space-y-2">
                    <h5 className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Video URL</h5>
                    <div className="rounded-2xl border aspect-video bg-muted flex items-center justify-center">
                      <Video className="text-muted-foreground opacity-50" />
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-10 pt-0">
                <Button className="w-full h-14 text-lg font-bold shadow-lg" onClick={completeOnboarding} disabled={loading}>
                  {loading ? <Loader2 className="animate-spin" /> : "Submit Application for Review"}
                </Button>
              </CardFooter>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}



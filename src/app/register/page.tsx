"use client";

import React, { useState } from "react";
import { createClient } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Car, Loader2, ArrowRight, User, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<"CUSTOMER" | "VENDOR">("CUSTOMER");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const supabase = createClient();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { data: authData, error: signupError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          role,
        }
      }
    });

    if (signupError) {
      setError(signupError.message);
      setLoading(false);
    } else {
      // In a real app, we'd wait for email confirmation or use a server action to create the profile
      // For this phase, we'll redirect to a success page or login
      router.push("/login?message=Check your email to confirm your account");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/40 p-6">
      <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-700">
        <div className="text-center space-y-4">
          <a href="/" className="inline-flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground transition-transform group-hover:rotate-6">
              <Car size={22} />
            </div>
            <span className="text-2xl font-headline font-bold tracking-tight">RentNow<span className="text-primary">PK</span></span>
          </a>
          <h1 className="text-3xl font-headline font-bold">Create Account</h1>
          <p className="text-muted-foreground">Join Pakistan's premier vehicle rental marketplace.</p>
        </div>

        <Card className="shadow-xl border-primary/10">
          <CardHeader>
            <div className="flex justify-center mb-6">
              <Tabs defaultValue="CUSTOMER" onValueChange={(v) => setRole(v as any)} className="w-full">
                <TabsList className="grid w-full grid-cols-2 bg-muted/50">
                  <TabsTrigger value="CUSTOMER" className="font-bold">I want to Rent</TabsTrigger>
                  <TabsTrigger value="VENDOR" className="font-bold">I want to Host</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            <CardTitle className="text-xl">Register as {role === "VENDOR" ? "Vendor" : "Customer"}</CardTitle>
            <CardDescription>Enter your details below to create your account.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-2">
                <Input
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-12 bg-background border-border"
                  required
                />
              </div>
              <div className="space-y-2">
                <Input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 bg-background border-border"
                  required
                />
              </div>
              <div className="space-y-2">
                <Input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 bg-background border-border"
                  required
                />
              </div>
              {error && <p className="text-sm text-destructive font-bold">{error}</p>}
              <Button type="submit" className="w-full h-12 text-lg font-bold shadow-lg" disabled={loading}>
                {loading ? <Loader2 className="animate-spin mr-2" /> : "Create Account"}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4 pt-4 border-t border-muted">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Already have an account?</span>
              <a href="/login" className="text-primary font-bold hover:underline">Log in</a>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { createClient } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Car, Loader2, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error: loginError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (loginError) {
      setError(loginError.message);
      setLoading(false);
    } else {
      router.push("/"); // Redirect to home or specific dashboard later
      router.refresh();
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
          <h1 className="text-3xl font-headline font-bold">Welcome Back</h1>
          <p className="text-muted-foreground">Sign in to your RentNowPK account to continue.</p>
        </div>

        <Card className="shadow-xl border-primary/10">
          <CardHeader>
            <CardTitle className="text-xl">Sign In</CardTitle>
            <CardDescription>Enter your credentials to access your dashboard.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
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
                {loading ? <Loader2 className="animate-spin mr-2" /> : "Sign In"}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4 pt-4 border-t border-muted">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Don't have an account?</span>
              <a href="#" className="text-primary font-bold hover:underline">Register now</a>
            </div>
          </CardFooter>
        </Card>

        {/* Test Accounts Help */}
        <Card className="bg-primary/5 border-primary/20 shadow-none">
          <CardHeader className="py-4">
            <CardTitle className="text-xs font-bold uppercase tracking-widest text-primary">Pre-defined Test Accounts (Phase 3)</CardTitle>
          </CardHeader>
          <CardContent className="text-xs space-y-2 opacity-80">
            <div className="flex justify-between items-center bg-white p-2 rounded-lg border border-primary/10">
              <span className="font-bold">vendo1@renotnowpk.com</span>
              <Badge variant="secondary" className="bg-primary/10 text-primary">VENDOR</Badge>
            </div>
            <div className="flex justify-between items-center bg-white p-2 rounded-lg border border-primary/10">
              <span className="font-bold">customer1@renotnowpk.com</span>
              <Badge variant="secondary" className="bg-primary/10 text-primary">CUSTOMER</Badge>
            </div>
            <div className="flex justify-between items-center bg-white p-2 rounded-lg border border-primary/10">
              <span className="font-bold">admin1@renotnowpk.com</span>
              <Badge variant="secondary" className="bg-primary/10 text-primary">ADMIN</Badge>
            </div>
            <p className="text-center pt-2 font-bold text-primary">Password: Test*123</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

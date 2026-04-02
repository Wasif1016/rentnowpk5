"use client";

import React, { useState } from "react";
import { 
  Plus, 
  Car, 
  LayoutDashboard, 
  MessageSquare, 
  Bell, 
  Settings, 
  LogOut, 
  ShieldCheck, 
  CheckCircle2,
  Menu,
  X,
  CreditCard,
  Video,
  User
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function VendorDashboardLayout({
  children,
  isVerified = false,
}: {
  children: React.ReactNode;
  isVerified?: boolean;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const supabase = createClient();
  const router = useRouter();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  return (
    <div className="flex h-screen bg-muted/30 overflow-hidden font-body">
      {/* Sidebar */}
      <aside className={cn(
        "bg-white border-r border-border transition-all duration-300 z-50 flex flex-col pt-8",
        sidebarOpen ? "w-64" : "w-20"
      )}>
        <div className="px-6 mb-10 flex items-center justify-between">
          <a href="/" data-state={sidebarOpen ? "open" : "closed"} className="flex items-center gap-2 group overflow-hidden">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground flex-shrink-0">
              <Car size={18} />
            </div>
            {sidebarOpen && <span className="text-xl font-headline font-bold truncate">RentNow<span className="text-primary">PK</span></span>}
          </a>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {[
            { icon: LayoutDashboard, label: "Dashboard", active: true },
            { icon: Plus, label: "Add Vehicle", active: false },
            { icon: Car, label: "Fleet Mgmt", active: false },
            { icon: MessageSquare, label: "Messages", active: false },
            { icon: Bell, label: "Notifications", active: false },
          ].map((item, i) => (
            <Button
              key={i}
              variant={item.active ? "secondary" : "ghost"}
              className={cn(
                "w-full justify-start h-12 rounded-xl group",
                !sidebarOpen && "px-3"
              )}
            >
              <item.icon className={cn("w-5 h-5", item.active ? "text-primary" : "text-muted-foreground")} />
              {sidebarOpen && <span className="ml-3 font-bold">{item.label}</span>}
            </Button>
          ))}
        </nav>

        <div className="p-4 border-t border-border mt-auto">
          <Button
            variant="ghost"
            onClick={handleLogout}
            className={cn("w-full justify-start h-12 rounded-xl text-destructive hover:bg-destructive/10", !sidebarOpen && "px-3")}
          >
            <LogOut className="w-5 h-5" />
            {sidebarOpen && <span className="ml-3 font-bold">Sign Out</span>}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto flex flex-col relative">
        <header className="h-20 border-b bg-white/80 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between px-8">
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X /> : <Menu />}
          </Button>
          
          <div className="flex items-center gap-4">
            {!isVerified && (
              <Badge variant="destructive" className="animate-pulse px-3 py-1 bg-destructive/10 text-destructive border-none font-bold flex items-center gap-2">
                <CheckCircle2 size={12} />
                Unverified Profile
              </Badge>
            )}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full bg-primary/10 border border-primary/20 p-0 overflow-hidden">
                  <span className="text-primary font-bold">V</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48" align="end">
                <DropdownMenuLabel className="font-normal">
                  <p className="text-sm font-bold">Vendor Account</p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <a href="/vendor/dashboard" className="cursor-pointer flex items-center">
                    <LayoutDashboard className="mr-2 h-4 w-4" />
                    <span>Dashboard</span>
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/settings" className="cursor-pointer flex items-center">
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                  </a>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="text-destructive font-bold cursor-pointer"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Sign Out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto w-full">
          {!isVerified && (
            <Card className="mb-10 bg-primary/5 border-primary/20 shadow-organic">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <ShieldCheck className="text-primary w-6 h-6" />
                  <CardTitle className="text-2xl font-headline font-bold">Start Your Journey as a Host</CardTitle>
                </div>
                <CardDescription className="text-lg">To maintain Pakistan's most trusted marketplace, every vendor must undergo identity verification.</CardDescription>
              </CardHeader>
              <CardContent className="grid md:grid-cols-2 gap-8 pt-4">
                <div className="flex gap-4 group">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm border border-primary/10 group-hover:rotate-6 transition-transform">
                    <CreditCard className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">ID Verification</h4>
                    <p className="text-sm text-muted-foreground">Original CNIC or Passport photo required for real-time human verification.</p>
                  </div>
                </div>
                <div className="flex gap-4 group">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm border border-primary/10 group-hover:rotate-6 transition-transform">
                    <Video className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Video Introduction</h4>
                    <p className="text-sm text-muted-foreground">A 1-minute video confirming your identity and the vehicles you wish to list.</p>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="pt-6">
                <Button className="h-12 px-8 font-bold shadow-lg shadow-primary/20" asChild>
                  <a href="/vendor/onboarding">Complete Verification Now</a>
                </Button>
              </CardFooter>
            </Card>
          )}

          {children}
        </div>
      </main>
    </div>
  );
}

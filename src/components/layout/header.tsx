"use client";

import React, { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { 
  User, 
  Settings, 
  LogOut, 
  Car, 
  MapPin, 
  LayoutDashboard,
  Bell,
  Search,
  Menu
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";

export function Header() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      setLoading(false);
    };
    getUser();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user || null);
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-[60] border-b border-border/40 transition-all duration-300">
      <div className="flex justify-between items-center w-full px-6 py-4 max-w-screen-2xl mx-auto h-20">
        <div className="flex items-center gap-12">
          <Link href="/" className="text-2xl font-headline font-bold flex items-center gap-2 group">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground transition-transform group-hover:rotate-6">
              <Car size={18} />
            </div>
            <span className="tracking-tight">RentNow<span className="text-primary">PK</span></span>
          </Link>

          <div className="hidden md:flex gap-8 items-center font-medium">
            <Link href="/explore" className="text-sm hover:text-primary transition-colors font-bold">Explore</Link>
            <Link href="/vendor/onboarding" className="text-sm hover:text-primary transition-colors">Host Your Car</Link>
            {user && (
              <Link href="/bookings" className="text-sm hover:text-primary transition-colors">My Bookings</Link>
            )}
            <Link href="/safety" className="text-sm hover:text-primary transition-colors">Safety</Link>

          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/explore">
            <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:bg-primary/5 transition-all">
              <Search className="w-5 h-5" />
            </Button>
          </Link>

          {!loading && (
            <>
              {user ? (
                <>
                  <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full ring-2 ring-white"></span>
                  </Button>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="relative h-10 w-10 rounded-full bg-muted border p-0 overflow-hidden">
                        {user.user_metadata?.avatar_url ? (
                          <img src={user.user_metadata.avatar_url} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                          <User className="w-5 h-5" />
                        )}
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56" align="end">
                      <DropdownMenuLabel className="font-normal">
                        <div className="flex flex-col space-y-1">
                          <p className="text-sm font-medium leading-none">{user.user_metadata?.name || "Member"}</p>
                          <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                        </div>
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <Link 
                          href={
                            user.user_metadata?.role === 'VENDOR' 
                              ? '/vendor/dashboard' 
                              : user.user_metadata?.role === 'ADMIN' 
                                ? '/admin/dashboard' 
                                : '/vendor/dashboard'
                          } 
                          className="cursor-pointer"
                        >
                          <LayoutDashboard className="mr-2 h-4 w-4" />
                          <span>Dashboard</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/bookings" className="cursor-pointer">
                          <Car className="mr-2 h-4 w-4" />
                          <span>My Bookings</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/settings" className="cursor-pointer">
                          <Settings className="mr-2 h-4 w-4" />
                          <span>Settings</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleLogout} className="text-destructive font-bold cursor-pointer">
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Log out</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              ) : (
                <div className="flex items-center gap-3">
                  <Button variant="ghost" asChild className="font-bold">
                    <Link href="/login">Log In</Link>
                  </Button>
                  <Button asChild className="font-bold shadow-lg shadow-primary/20">
                    <Link href="/register">Sign Up</Link>
                  </Button>
                </div>
              )}
            </>
          )}
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </nav>
  );
}

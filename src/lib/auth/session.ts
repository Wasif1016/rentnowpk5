import { createClient } from "@/lib/supabase";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export const getRequiredUser = async () => {
  const supabase = createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }

  // Also fetch the internal DB user profile (role-based)
  const dbUsers = await db
    .select()
    .from(users)
    .where(eq(users.supabaseId, user.id))
    .limit(1);
    
  if (dbUsers.length === 0) {
    // This might happen if auth is successful but profile not created yet
    // For now, redirect to a setup or just login
    redirect("/login");
  }

  return {
    ...user,
    profile: dbUsers[0]
  };
};

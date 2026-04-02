import * as dotenv from "dotenv";
dotenv.config({ path: ".env" });

import { createAdminClient } from "../supabase";
import { db } from "./index";
import { users } from "./schema";
import { eq } from "drizzle-orm";

const testAccounts = [
  { email: "vendo1@renotnowpk.com", role: "VENDOR" as const, name: "Test Vendor" },
  { email: "customer1@renotnowpk.com", role: "CUSTOMER" as const, name: "Test Customer" },
  { email: "admin1@renotnowpk.com", role: "ADMIN" as const, name: "Test Admin" },
];

const password = "Test*123";

async function seed() {
  const supabase = createAdminClient();

  for (const account of testAccounts) {
    console.log(`Processing ${account.email}...`);

    // 1. Create/Sign up in Supabase Auth if not exists
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email: account.email,
      password: password,
      email_confirm: true,
      user_metadata: { name: account.name }
    });

    if (authError && authError.message !== "User already exists" && !authError.message.includes("registered")) {
      console.error(`Auth Error for ${account.email}:`, authError.message);
      continue;
    }

    let supabaseId = authData.user?.id;

    // If user existed, find them
    if (!supabaseId) {
      const { data: listData } = await supabase.auth.admin.listUsers();
      supabaseId = listData.users.find(u => u.email === account.email)?.id;
    }

    if (!supabaseId) {
      console.error(`Could not find or create Supabase ID for ${account.email}`);
      continue;
    }

    // 2. Create in public.users table if not exists
    let dbUser = await db.select().from(users).where(eq(users.email, account.email)).limit(1);

    if (dbUser.length === 0) {
      const [newUser] = await db.insert(users).values({
        supabaseId: supabaseId,
        email: account.email,
        name: account.name,
        role: account.role,
      }).returning();
      dbUser = [newUser];
      console.log(`Created DB profile for ${account.email}`);
    } else {
      console.log(`DB profile already exists for ${account.email}`);
    }

    // 3. Create agency and vehicles if vendor
    if (account.role === "VENDOR" && dbUser[0]) {
      // Check if agency exists
      const { agencies, vehicles } = await import("./schema");
      let existingAgency = await db.select().from(agencies).where(eq(agencies.userId, dbUser[0].id)).limit(1);
      let agencyId;
      
      if (existingAgency.length === 0) {
        const [newAgency] = await db.insert(agencies).values({
          userId: dbUser[0].id,
          agencyName: "Demo Premium Autos",
          isVerified: true,
          registrationNumber: "REG-12345",
        }).returning();
        agencyId = newAgency.id;
        console.log("Created demo agency for vendor");
      } else {
        agencyId = existingAgency[0].id;
        console.log("Agency already exists for vendor");
      }

      // Check if vehicles exist
      const existingVehicles = await db.select().from(vehicles).where(eq(vehicles.agencyId, agencyId));
      if (existingVehicles.length === 0) {
        await db.insert(vehicles).values([
          {
            agencyId,
            make: "Toyota",
            model: "Land Cruiser V8",
            year: 2022,
            plateNumber: "LXV-888",
            type: "SUV",
            dailyRate: "45000",
            monthlyRate: "1200000",
            withDriverOnly: false,
            withoutDriverAvailable: true,
            description: "Luxury performance meets everyday reliability. Perfect for rugged terrain and city driving.",
            mainImageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCdeIqJungh24SbqENhgGrUjC6uPrHWvdJ-jyiM8vXaqm8W40amOydt-RSOibVgLWLVkiKzgH7oxPNBDJ0WqbdPj06y0w_Qm2sRAKY02c8MbNNkEGvXMMJmC6xLU_JSA4giuyiGaBzEkTdUz_RggW7jMNo_ESaXLGjfnHrlSFqFTsrTsoRbrRm7t-5or-SI8L-cthaHmiN30P3X3wuBZw3F8C7hePwdOmNSzaULz6pdgJ1WnrwiUvHEOr0Quz5bSbi3uDakWbmzjx5W",
            images: [],
            city: "Lahore",
            isAvailable: true,
            transmission: "Automatic",
            fuelType: "Diesel"
          },
          {
            agencyId,
            make: "Honda",
            model: "Civic RS",
            year: 2023,
            plateNumber: "HRS-123",
            type: "Sedan",
            dailyRate: "12000",
            monthlyRate: "300000",
            withDriverOnly: false,
            withoutDriverAvailable: true,
            description: "Sporty and elegant. The Civic RS offers an exceptional driving experience with modern tech.",
            mainImageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuARIHwLz5NRk7Nh-ibBBnx1JvIaOKZGOKUd3Vszz4Tv2huGZVEXeItRiFpcGEapqsR1uSLe0Dsi5cAyNZyTnE4lO9Su6vBHuC_NtjfVReyGqowHLT9E1zlgn7oJnMvIRhOR5vRlY54ekcIFaxGrILg012T_T86eaWruzxvNETJO4p7tHncS7I_fP17JT_ILc4FXwt9BquV_9dW3PmsuVUuLtBxUGiP3js6cxP8BT47pWTi3y20MorK3fBdNRB0r7h8tej9Rjl3dz3Xx",
            images: [],
            city: "Islamabad",
            isAvailable: true,
            transmission: "Automatic",
            fuelType: "Petrol"
          },
          {
            agencyId,
            make: "Suzuki",
            model: "Swift GLX",
            year: 2024,
            plateNumber: "SWT-456",
            type: "Hatchback",
            dailyRate: "6500",
            monthlyRate: "160000",
            withDriverOnly: false,
            withoutDriverAvailable: true,
            description: "Compact, efficient, and perfect for the city. Easy to drive and very economical.",
            mainImageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCg4R5bYDrbOxEgH_zZICxTIMRVMrqfiBeK5LDWXlwOz2ZB3tjoOvzg8-aCWjLg2iYBkbdVwb5W005rX-9a9MOUYS0r-iVI3P-LZkK3mA7XQvkhcu9eSuwa_1NYs5vnkpZe55cPfZKUTEGr6LQhDL7DyKIW1TOnQpVDupzWbVMhSl4p2vQtdn3pc8YnW98WGOEAwIgDarz9ntHCY_bI876Now4BtNSfvZrExakU7H3rCJdmbbjWQeuZIAR-LimZfng-6D3Bbu2pUQNE",
            images: [],
            city: "Karachi",
            isAvailable: true,
            transmission: "Automatic",
            fuelType: "Petrol"
          }
        ]);
        console.log("Created 3 demo vehicles for vendor");
      } else {
        console.log(`Vendor already has ${existingVehicles.length} vehicles`);
      }
    }
  }

  process.exit(0);
}

seed().catch(err => {
  console.error("Seed failed:", err);
  process.exit(1);
});

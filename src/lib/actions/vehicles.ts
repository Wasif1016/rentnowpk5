// "use cache";

import { db } from "@/lib/db";
import { vehicles, agencies } from "@/lib/db/schema";
import { eq, and, gte, lte, ilike, or, desc, sql } from "drizzle-orm";

export interface FilterOptions {
  city?: string;
  type?: string;
  minPrice?: number;
  maxPrice?: number;
  transmission?: string;
  fuelType?: string;
  search?: string;
}

export async function getFilteredVehicles(filters: FilterOptions) {
  const { city, type, minPrice, maxPrice, transmission, fuelType, search } = filters;

  const conditions = [];

  if (city && city !== "All Cities") {
    conditions.push(ilike(vehicles.city, `%${city}%`));
  }

  if (type && type !== "All Types") {
    conditions.push(ilike(vehicles.type, `%${type}%`));
  }

  if (minPrice) {
    conditions.push(gte(vehicles.dailyRate, minPrice.toString()));
  }

  if (maxPrice) {
    conditions.push(lte(vehicles.dailyRate, maxPrice.toString()));
  }

  if (transmission && transmission !== "Any") {
    conditions.push(eq(vehicles.transmission, transmission));
  }

  if (fuelType && fuelType !== "Any") {
    conditions.push(eq(vehicles.fuelType, fuelType));
  }

  if (search) {
     conditions.push(or(
        ilike(vehicles.make, `%${search}%`),
        ilike(vehicles.model, `%${search}%`),
        ilike(vehicles.description, `%${search}%`)
     ));
  }

  // Always show only available vehicles
  conditions.push(sql`"vehicles"."is_available" = true`);

  const results = await db
    .select({
      id: vehicles.id,
      agencyId: vehicles.agencyId,
      make: vehicles.make,
      model: vehicles.model,
      year: vehicles.year,
      plateNumber: vehicles.plateNumber,
      type: vehicles.type,
      dailyRate: vehicles.dailyRate,
      monthlyRate: vehicles.monthlyRate,
      withDriverOnly: vehicles.withDriverOnly,
      withoutDriverAvailable: vehicles.withoutDriverAvailable,
      description: vehicles.description,
      mainImageUrl: vehicles.mainImageUrl,
      images: vehicles.images,
      city: vehicles.city,
      isAvailable: vehicles.isAvailable,
      transmission: vehicles.transmission,
      fuelType: vehicles.fuelType,
      createdAt: vehicles.createdAt,
      agencyName: agencies.agencyName,
    })
    .from(vehicles)
    .innerJoin(agencies, eq(vehicles.agencyId, agencies.id))
    .where(and(...conditions))
    .orderBy(desc(vehicles.createdAt));

  return results;
}

export async function getVehicleById(id: string) {
  const results = await db
    .select({
      id: vehicles.id,
      agencyId: vehicles.agencyId,
      make: vehicles.make,
      model: vehicles.model,
      year: vehicles.year,
      plateNumber: vehicles.plateNumber,
      type: vehicles.type,
      dailyRate: vehicles.dailyRate,
      monthlyRate: vehicles.monthlyRate,
      withDriverOnly: vehicles.withDriverOnly,
      withoutDriverAvailable: vehicles.withoutDriverAvailable,
      description: vehicles.description,
      mainImageUrl: vehicles.mainImageUrl,
      images: vehicles.images,
      city: vehicles.city,
      isAvailable: vehicles.isAvailable,
      transmission: vehicles.transmission,
      fuelType: vehicles.fuelType,
      createdAt: vehicles.createdAt,
      agencyName: agencies.agencyName,
    })
    .from(vehicles)
    .innerJoin(agencies, eq(vehicles.agencyId, agencies.id))
    .where(eq(vehicles.id, id))
    .limit(1);

  return results[0] || null;
}

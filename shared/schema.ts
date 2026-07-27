import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export type CommonIssue = {
  title: string;
  description: string;
  severity: "Low" | "Medium" | "High" | "Critical";
  repairCost: string;
  typicalMileage: string;
  frequency: "Rare" | "Occasional" | "Common";
  recommendation: string;
};

export const cars = pgTable("cars", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  make: text("make").notNull(),
  model: text("model").notNull(),
  generation: text("generation"),
  trim: text("trim"),
  yearStart: integer("year_start").notNull(),
  yearEnd: integer("year_end"),

  engineType: text("engine_type").notNull(),
  horsepower: integer("horsepower").notNull(),
  torque: integer("torque").notNull(),
  fuelType: text("fuel_type").notNull(),
  mpg: real("mpg"),
  co2Emissions: integer("co2_emissions"),
  drivetrain: text("drivetrain").notNull(),
  transmission: text("transmission").notNull(),
  acceleration: real("acceleration"),
  topSpeed: integer("top_speed"),
  engineSize: real("engine_size"),

  insuranceGroup: integer("insurance_group"),
  kerbWeight: integer("kerb_weight"),
  bootCapacity: integer("boot_capacity"),

  averagePrice: integer("average_price").notNull(),
  priceMin: integer("price_min"),
  priceMax: integer("price_max"),
  valueScore: text("value_score").notNull(),

  annualRoadTax: integer("annual_road_tax"),
  estimatedFuelCost: integer("estimated_fuel_cost"),
  estimatedServiceCost: integer("estimated_service_cost"),

  overallRating: real("overall_rating").notNull(),
  performanceRating: real("performance_rating"),
  reliabilityRating: real("reliability_rating"),
  runningCostsRating: real("running_costs_rating"),
  equipmentRating: real("equipment_rating"),
  valueRating: real("value_rating"),

  bodyType: text("body_type").notNull(),
  imageUrl: text("image_url").notNull(),
  description: text("description"),

  commonIssues: jsonb("common_issues").$type<CommonIssue[]>(),
});

export const reviews = pgTable("reviews", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  carId: varchar("car_id").notNull().references(() => cars.id, { onDelete: "cascade" }),
  authorName: text("author_name").notNull(),
  rating: real("rating").notNull(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  pros: text("pros").array(),
  cons: text("cons").array(),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const insertCarSchema = createInsertSchema(cars).omit({ id: true }).extend({
  yearStart: z.number().min(1900).max(2030),
  yearEnd: z.number().min(1900).max(2030).optional().nullable(),
  horsepower: z.number().min(50).max(2000),
  torque: z.number().min(50).max(2000),
  mpg: z.number().min(5).max(300).optional().nullable(),
  co2Emissions: z.number().min(0).max(500).optional().nullable(),
  acceleration: z.number().min(2).max(30).optional().nullable(),
  topSpeed: z.number().min(50).max(350).optional().nullable(),
  engineSize: z.number().min(0.5).max(10).optional().nullable(),
  insuranceGroup: z.number().min(1).max(50).optional().nullable(),
  kerbWeight: z.number().min(500).max(4000).optional().nullable(),
  bootCapacity: z.number().min(100).max(3000).optional().nullable(),
  averagePrice: z.number().min(500).max(500000),
  priceMin: z.number().min(500).max(500000).optional().nullable(),
  priceMax: z.number().min(500).max(500000).optional().nullable(),
  annualRoadTax: z.number().min(0).max(2000).optional().nullable(),
  estimatedFuelCost: z.number().min(0).max(10000).optional().nullable(),
  estimatedServiceCost: z.number().min(0).max(5000).optional().nullable(),
  overallRating: z.number().min(0).max(10),
  performanceRating: z.number().min(0).max(10).optional().nullable(),
  reliabilityRating: z.number().min(0).max(10).optional().nullable(),
  runningCostsRating: z.number().min(0).max(10).optional().nullable(),
  equipmentRating: z.number().min(0).max(10).optional().nullable(),
  valueRating: z.number().min(0).max(10).optional().nullable(),
  commonIssues: z.array(z.object({
    title: z.string(),
    description: z.string(),
    severity: z.enum(["Low", "Medium", "High", "Critical"]),
    repairCost: z.string(),
    typicalMileage: z.string(),
    frequency: z.enum(["Rare", "Occasional", "Common"]),
    recommendation: z.string(),
  })).optional().nullable(),
});

export const insertReviewSchema = createInsertSchema(reviews).omit({ id: true, createdAt: true }).extend({
  rating: z.number().min(0).max(5),
});

export type Car = typeof cars.$inferSelect;
export type InsertCar = z.infer<typeof insertCarSchema>;
export type Review = typeof reviews.$inferSelect;
export type InsertReview = z.infer<typeof insertReviewSchema>;

export type CarFilters = {
  search?: string;
  make?: string;
  fuelType?: string;
  bodyType?: string;
  drivetrain?: string;
  generation?: string;
  minPrice?: number;
  maxPrice?: number;
  minHorsepower?: number;
  maxHorsepower?: number;
  minMpg?: number;
  maxMpg?: number;
  minYear?: number;
  maxYear?: number;
};

export type SortOption =
  | "price-asc"
  | "price-desc"
  | "rating-desc"
  | "horsepower-desc"
  | "mpg-desc"
  | "year-desc"
  | "reliability-desc";

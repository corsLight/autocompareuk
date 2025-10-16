import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Car table - main entity for the application
export const cars = pgTable("cars", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  make: text("make").notNull(),
  model: text("model").notNull(),
  yearStart: integer("year_start").notNull(),
  yearEnd: integer("year_end"), // null means currently in production
  
  // Engine specs
  engineType: text("engine_type").notNull(), // e.g., "2.0L Turbocharged Petrol"
  horsepower: integer("horsepower").notNull(),
  torque: integer("torque").notNull(), // Nm
  fuelType: text("fuel_type").notNull(), // Petrol, Diesel, Hybrid, Electric
  
  // Performance & efficiency
  mpg: real("mpg"), // Combined MPG
  drivetrain: text("drivetrain").notNull(), // FWD, RWD, AWD
  transmission: text("transmission").notNull(), // Manual, Automatic, CVT
  acceleration: real("acceleration"), // 0-60 mph in seconds
  topSpeed: integer("top_speed"), // mph
  
  // Pricing & value
  averagePrice: integer("average_price").notNull(), // In GBP
  valueScore: text("value_score").notNull(), // "Good Value", "Fair Value", "Overpriced", "Bargain"
  
  // Ratings
  overallRating: real("overall_rating").notNull(), // Out of 10
  performanceRating: real("performance_rating"), // Out of 10
  reliabilityRating: real("reliability_rating"), // Out of 10
  
  // Additional info
  bodyType: text("body_type").notNull(), // Sedan, Hatchback, SUV, Coupe, etc.
  imageUrl: text("image_url").notNull(),
  description: text("description"),
});

// Reviews table - prepared for future implementation
export const reviews = pgTable("reviews", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  carId: varchar("car_id").notNull().references(() => cars.id, { onDelete: "cascade" }),
  authorName: text("author_name").notNull(),
  rating: real("rating").notNull(), // Out of 5
  title: text("title").notNull(),
  content: text("content").notNull(),
  pros: text("pros").array(), // Array of pros
  cons: text("cons").array(), // Array of cons
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

// Insert schemas
export const insertCarSchema = createInsertSchema(cars).omit({
  id: true,
}).extend({
  yearStart: z.number().min(1900).max(2030),
  yearEnd: z.number().min(1900).max(2030).optional().nullable(),
  horsepower: z.number().min(50).max(2000),
  torque: z.number().min(50).max(2000),
  mpg: z.number().min(5).max(200).optional().nullable(),
  acceleration: z.number().min(2).max(30).optional().nullable(),
  topSpeed: z.number().min(50).max(300).optional().nullable(),
  averagePrice: z.number().min(1000).max(500000),
  overallRating: z.number().min(0).max(10),
  performanceRating: z.number().min(0).max(10).optional().nullable(),
  reliabilityRating: z.number().min(0).max(10).optional().nullable(),
});

export const insertReviewSchema = createInsertSchema(reviews).omit({
  id: true,
  createdAt: true,
}).extend({
  rating: z.number().min(0).max(5),
});

// Select types
export type Car = typeof cars.$inferSelect;
export type InsertCar = z.infer<typeof insertCarSchema>;

export type Review = typeof reviews.$inferSelect;
export type InsertReview = z.infer<typeof insertReviewSchema>;

// Filter types for search/filter functionality
export type CarFilters = {
  search?: string;
  make?: string;
  fuelType?: string;
  bodyType?: string;
  drivetrain?: string;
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
  | "year-desc";

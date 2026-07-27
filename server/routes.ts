import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCarSchema, type CarFilters, type SortOption } from "@shared/schema";
import { z } from "zod";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // GET /api/cars - Get all cars with optional filters and sorting
  app.get("/api/cars", async (req, res) => {
    try {
      const filters: CarFilters = {
        search: (req.query.search as string) || undefined,
        make: (req.query.make as string) || undefined,
        fuelType: (req.query.fuelType as string) || undefined,
        bodyType: (req.query.bodyType as string) || undefined,
        drivetrain: (req.query.drivetrain as string) || undefined,
        generation: (req.query.generation as string) || undefined,
        minPrice: req.query.minPrice ? parseInt(req.query.minPrice as string) : undefined,
        maxPrice: req.query.maxPrice ? parseInt(req.query.maxPrice as string) : undefined,
        minHorsepower: req.query.minHorsepower ? parseInt(req.query.minHorsepower as string) : undefined,
        maxHorsepower: req.query.maxHorsepower ? parseInt(req.query.maxHorsepower as string) : undefined,
        minMpg: req.query.minMpg ? parseFloat(req.query.minMpg as string) : undefined,
        maxMpg: req.query.maxMpg ? parseFloat(req.query.maxMpg as string) : undefined,
        minYear: req.query.minYear ? parseInt(req.query.minYear as string) : undefined,
        maxYear: req.query.maxYear ? parseInt(req.query.maxYear as string) : undefined,
      };

      const sort = (req.query.sort as SortOption) || undefined;
      const cars = await storage.getCars(filters, sort);
      res.json(cars);
    } catch (error) {
      console.error("Error fetching cars:", error);
      res.status(500).json({ error: "Failed to fetch cars" });
    }
  });

  // GET /api/cars/compare - Get multiple cars for comparison (must come before /:id)
  app.get("/api/cars/compare", async (req, res) => {
    try {
      const ids = (req.query.ids as string)?.split(",").filter(Boolean) || [];

      if (ids.length === 0) {
        return res.status(400).json({ error: "No car IDs provided" });
      }

      const cars = await storage.getCarsByIds(ids);
      res.json(cars);
    } catch (error) {
      console.error("Error fetching cars for comparison:", error);
      res.status(500).json({ error: "Failed to fetch cars for comparison" });
    }
  });

  // GET /api/cars/:id - Get single car by ID
  app.get("/api/cars/:id", async (req, res) => {
    try {
      const car = await storage.getCarById(req.params.id);

      if (!car) {
        return res.status(404).json({ error: "Car not found" });
      }

      res.json(car);
    } catch (error) {
      console.error("Error fetching car:", error);
      res.status(500).json({ error: "Failed to fetch car" });
    }
  });

  // POST /api/cars - Create new car (admin)
  app.post("/api/cars", async (req, res) => {
    try {
      const validationResult = insertCarSchema.safeParse(req.body);

      if (!validationResult.success) {
        const errorMessage = fromZodError(validationResult.error).toString();
        return res.status(400).json({ error: errorMessage });
      }

      const car = await storage.createCar(validationResult.data);
      res.status(201).json(car);
    } catch (error) {
      console.error("Error creating car:", error);
      res.status(500).json({ error: "Failed to create car" });
    }
  });

  // PUT /api/cars/:id - Update car (admin)
  app.put("/api/cars/:id", async (req, res) => {
    try {
      const validationResult = insertCarSchema.safeParse(req.body);

      if (!validationResult.success) {
        const errorMessage = fromZodError(validationResult.error).toString();
        return res.status(400).json({ error: errorMessage });
      }

      const car = await storage.updateCar(req.params.id, validationResult.data);

      if (!car) {
        return res.status(404).json({ error: "Car not found" });
      }

      res.json(car);
    } catch (error) {
      console.error("Error updating car:", error);
      res.status(500).json({ error: "Failed to update car" });
    }
  });

  // DELETE /api/cars/:id - Delete car (admin)
  app.delete("/api/cars/:id", async (req, res) => {
    try {
      const success = await storage.deleteCar(req.params.id);

      if (!success) {
        return res.status(404).json({ error: "Car not found" });
      }

      res.status(204).send();
    } catch (error) {
      console.error("Error deleting car:", error);
      res.status(500).json({ error: "Failed to delete car" });
    }
  });

  // GET /api/manufacturers - Get list of unique manufacturers
  app.get("/api/manufacturers", async (req, res) => {
    try {
      const manufacturers = await storage.getManufacturers();
      res.json(manufacturers);
    } catch (error) {
      console.error("Error fetching manufacturers:", error);
      res.status(500).json({ error: "Failed to fetch manufacturers" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

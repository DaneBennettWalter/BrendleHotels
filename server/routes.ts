import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertReservationSchema, insertContactInquirySchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Reservation routes
  app.post("/api/reservations", async (req, res) => {
    try {
      const validatedData = insertReservationSchema.parse(req.body);
      const reservation = await storage.createReservation(validatedData);
      res.json({ success: true, reservation });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ success: false, errors: error.errors });
      } else {
        res.status(500).json({ success: false, message: "Failed to create reservation" });
      }
    }
  });

  app.get("/api/reservations", async (req, res) => {
    try {
      const reservations = await storage.getReservations();
      res.json({ success: true, reservations });
    } catch (error) {
      res.status(500).json({ success: false, message: "Failed to fetch reservations" });
    }
  });

  app.get("/api/reservations/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const reservation = await storage.getReservation(id);
      if (!reservation) {
        res.status(404).json({ success: false, message: "Reservation not found" });
        return;
      }
      res.json({ success: true, reservation });
    } catch (error) {
      res.status(500).json({ success: false, message: "Failed to fetch reservation" });
    }
  });

  app.patch("/api/reservations/:id/status", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { status } = req.body;
      
      if (!status || !["pending", "confirmed", "cancelled"].includes(status)) {
        res.status(400).json({ success: false, message: "Invalid status" });
        return;
      }

      const reservation = await storage.updateReservationStatus(id, status);
      if (!reservation) {
        res.status(404).json({ success: false, message: "Reservation not found" });
        return;
      }
      
      res.json({ success: true, reservation });
    } catch (error) {
      res.status(500).json({ success: false, message: "Failed to update reservation status" });
    }
  });

  // Contact inquiry routes
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactInquirySchema.parse(req.body);
      const inquiry = await storage.createContactInquiry(validatedData);
      res.json({ success: true, inquiry });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ success: false, errors: error.errors });
      } else {
        res.status(500).json({ success: false, message: "Failed to create contact inquiry" });
      }
    }
  });

  app.get("/api/contact", async (req, res) => {
    try {
      const inquiries = await storage.getContactInquiries();
      res.json({ success: true, inquiries });
    } catch (error) {
      res.status(500).json({ success: false, message: "Failed to fetch contact inquiries" });
    }
  });

  app.patch("/api/contact/:id/status", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { status } = req.body;
      
      if (!status || !["unread", "read", "responded"].includes(status)) {
        res.status(400).json({ success: false, message: "Invalid status" });
        return;
      }

      const inquiry = await storage.updateInquiryStatus(id, status);
      if (!inquiry) {
        res.status(404).json({ success: false, message: "Contact inquiry not found" });
        return;
      }
      
      res.json({ success: true, inquiry });
    } catch (error) {
      res.status(500).json({ success: false, message: "Failed to update inquiry status" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

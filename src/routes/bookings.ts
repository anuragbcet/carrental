import { Router } from "express";
import { authMiddleware } from "../middlewares/auth";
import prisma from "../utils/db";
// import { success } from "zod";

const bookingRouter = Router();

bookingRouter.post("/", authMiddleware, async (req, res) => {
  const { carName, days, rent_per_day } = req.body;
  if (!carName || !rent_per_day || !days) {
    return res.status(401).json({ message: "Enter All the details" });
  }
  if (days > 365 || rent_per_day > 2000) {
    return res.status(400).json({ message: "Invalid inputs" });
  }
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: "User not found" });
    }
    const newBooking = await prisma.bookings.create({
      data: {
        user_id: userId,
        car_name: carName,
        days: days,
        rent_per_day: rent_per_day,
      },
    });
    return res.status(201).json({
      success: true,
      data: {
        message: "Booking created successfully",
        bookingId: newBooking.id,
        totalcost: newBooking.days * newBooking.rent_per_day,
      },
    });
  } catch (error) {
    return res.status(401).json({ message: "Booking not registered" });
  }
});

export default bookingRouter;

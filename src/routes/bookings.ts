import { Router } from "express";
import { authMiddleware } from "../middlewares/auth";
import prisma from "../utils/db";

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

bookingRouter.get("/:bookingId", authMiddleware, async (req, res) => {
  const bookingId = Number(req.params.bookingId);
  try {
    const booking = await prisma.bookings.findUnique({
      where: {
        id: bookingId,
      },
    });
    if (!booking) {
      return res.status(404).json({ message: "Booking not Found" });
    }
    if (booking.status == "CANCELLED") {
      return res.status(401).json({ message: "Booking is Cancelled" });
    }
    return res.status(201).json({
      success: true,
      data: {
        id: booking.id,
        car_name: booking.car_name,
        days: booking.days,
        rent_per_day: booking.rent_per_day,
        status: booking.status,
        totalCost: booking.days * booking.rent_per_day,
      },
    });
  } catch (error) {
    return res.status(404).json({ message: "Booking not found" });
  }
});

bookingRouter.put("/:bookingId", authMiddleware, async (req, res) => {
  const bookingId = Number(req.params.bookingId);
  const { carName, days, rent_per_day } = req.body;
  try {
    const booking = await prisma.bookings.findUnique({
      where: {
        id: bookingId,
      },
    });
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    const updatedBooking = await prisma.bookings.update({
      where: {
        id: bookingId,
        user_id: req.user?.id,
      },
      data: {
        car_name: carName,
        days: days,
        rent_per_day: rent_per_day,
        updatedAt: new Date(),
        status: "BOOKED",
      },
    });
    return res.status(200).json({
      success: true,
      data: {
        message: "Booking updated successfully",
        booking: {
          id: updatedBooking.id,
          car_name: updatedBooking.car_name,
          days: updatedBooking.days,
          rent_per_day: updatedBooking.rent_per_day,
          status: updatedBooking.status,
          totalCost: updatedBooking.days * updatedBooking.rent_per_day,
        },
      },
    });
  } catch (error) {
    return res.status(404).json({ message: "Booking not found" });
  }
});

bookingRouter.put("/:bookingId/completed", authMiddleware, async (req, res) => {
  const bookingId = Number(req.params.bookingId);
  try {
    const booking = await prisma.bookings.findUnique({
      where: {
        id: bookingId,
        user_id: req.user?.id,
      },
    });
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    const updatedBooking = await prisma.bookings.update({
      where: {
        id: bookingId,
        user_id: req.user?.id,
      },
      data: {
        updatedAt: new Date(),
        status: "COMPLETED",
      },
    });
    return res.status(200).json({
      success: true,
      data: {
        message: "Booking completed successfully",
        booking: {
          id: updatedBooking.id,
          car_name: updatedBooking.car_name,
          days: updatedBooking.days,
          rent_per_day: updatedBooking.rent_per_day,
          status: updatedBooking.status,
          totalCost: updatedBooking.days * updatedBooking.rent_per_day,
        },
      },
    });
  } catch (error) {
    return res.status(404).json({ message: "Booking not found" });
  }
});

bookingRouter.put("/:bookingId/cancel", authMiddleware, async (req, res) => {
  const bookingId = Number(req.params.bookingId);
  try {
    const booking = await prisma.bookings.findUnique({
      where: {
        id: bookingId,
        user_id: req.user?.id,
      },
    });
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    await prisma.bookings.update({
      where: {
        id: bookingId,
        user_id: req.user?.id,
      },
      data: {
        status: "CANCELLED",
      },
    });
    return res.status(200).json({
      message: "Booking cancelled !",
    });
  } catch (error) {
    return res.status(404).json({ message: "Booking not found" });
  }
});

export default bookingRouter;

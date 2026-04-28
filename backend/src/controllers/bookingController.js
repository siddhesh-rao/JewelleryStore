import Booking from "../models/Booking.js";
import Product from "../models/Product.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";
import { applyBookingTransition } from "../utils/stockTransitions.js";

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const createBooking = asyncHandler(async (req, res) => {
  const { productId, customerName, contact, notes } = req.validated.body;

  const product = await Product.findOne({
    isActive: true,
    $or: [{ productId }, { _id: productId.match(/^[0-9a-fA-F]{24}$/) ? productId : null }],
  });

  if (!product) {
    throw new ApiError(404, "Product not found");
  }

  applyBookingTransition(product, "Cancelled", "Booked");

  const booking = await Booking.create({
    product: product._id,
    productId: product.productId,
    customerName,
    contact,
    notes,
    unitPrice: product.price,
    status: "Booked",
  });

  await product.save();

  res.status(201).json({
    success: true,
    data: booking,
    message: "Product booked successfully",
  });
});

export const lookupBookings = asyncHandler(async (req, res) => {
  const { contact } = req.validated.query;
  const bookings = await Booking.find({
    contact: { $regex: `^${escapeRegex(contact.trim())}$`, $options: "i" },
  })
    .populate("product", "name imageUrl category price productId")
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    data: bookings,
  });
});

export const getBookings = asyncHandler(async (_req, res) => {
  const bookings = await Booking.find()
    .populate("product", "name imageUrl category price productId")
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    data: bookings,
  });
});

export const updateBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    throw new ApiError(404, "Booking not found");
  }

  const product = await Product.findById(booking.product);

  if (!product) {
    throw new ApiError(404, "Linked product not found");
  }

  const nextStatus = req.validated.body.status;
  const previousStatus = booking.status;

  applyBookingTransition(product, previousStatus, nextStatus);
  booking.status = nextStatus;

  if (nextStatus === "Sold" && previousStatus !== "Sold") {
    booking.soldAt = new Date();
  }

  if (nextStatus === "Delivered" && previousStatus !== "Delivered") {
    booking.deliveredAt = new Date();
    booking.soldAt = booking.soldAt || new Date();
  }

  await Promise.all([booking.save(), product.save()]);

  res.json({
    success: true,
    data: booking,
  });
});

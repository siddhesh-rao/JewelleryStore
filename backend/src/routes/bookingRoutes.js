import { Router } from "express";
import {
  getBookings,
  lookupBookings,
  updateBooking,
} from "../controllers/bookingController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validate.js";
import {
  bookingLookupSchema,
  updateBookingSchema,
} from "../validators/bookingValidators.js";

const router = Router();

router.get("/lookup", validate(bookingLookupSchema, "query"), lookupBookings);
router.get("/", protect, authorize("super-admin", "manager"), getBookings);
router.put(
  "/:id",
  protect,
  authorize("super-admin", "manager"),
  validate(updateBookingSchema),
  updateBooking
);

export default router;

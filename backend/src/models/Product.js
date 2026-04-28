import mongoose from "mongoose";

const categories = [
  "Gold",
  "Silver",
  "Diamond",
  "Bridal",
  "Platinum",
  "Gemstone",
  "Antique",
  "Custom",
];

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    category: {
      type: String,
      required: true,
      enum: categories,
    },
    stock: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    soldCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    bookedCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    imageUrl: {
      type: String,
      default: "",
    },
    productId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    qrCodeUrl: {
      type: String,
      default: "",
    },
    featured: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

productSchema.virtual("availabilityStatus").get(function getAvailabilityStatus() {
  if (this.stock > 0) {
    return "Available";
  }

  if (this.bookedCount > 0) {
    return "Booked";
  }

  return "Sold Out";
});

productSchema.virtual("inventorySummary").get(function getInventorySummary() {
  return {
    availableUnits: this.stock,
    bookedUnits: this.bookedCount,
    soldUnits: this.soldCount,
  };
});

const Product = mongoose.model("Product", productSchema);

export { categories };
export default Product;


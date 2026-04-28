import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import Product from "../models/Product.js";
import { generateProductId } from "../utils/generateProductId.js";
import { generateQrCode } from "../utils/generateQrCode.js";

const demoProducts = [
  {
    name: "Royal Kundan Bridal Set",
    description:
      "A grand bridal necklace set with kundan stones, layered detailing, and matching earrings designed for wedding ceremonies and reception styling.",
    price: 285000,
    category: "Bridal",
    stock: 3,
    soldCount: 2,
    bookedCount: 0,
    featured: true,
    imageUrl:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Maharani Gold Choker",
    description:
      "A statement 22K-inspired choker with layered motifs and a boutique showroom finish suited for festive and ceremonial wear.",
    price: 168000,
    category: "Gold",
    stock: 5,
    soldCount: 4,
    bookedCount: 0,
    featured: true,
    imageUrl:
      "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Solitaire Halo Diamond Ring",
    description:
      "A modern diamond ring with a halo setting, refined band profile, and premium gifting appeal for engagements and milestone occasions.",
    price: 124000,
    category: "Diamond",
    stock: 4,
    soldCount: 3,
    bookedCount: 0,
    featured: true,
    imageUrl:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Temple Silver Anklet Pair",
    description:
      "Handcrafted silver anklets with temple-inspired pattern work that balance everyday wearability with a festive traditional look.",
    price: 18500,
    category: "Silver",
    stock: 12,
    soldCount: 6,
    bookedCount: 0,
    featured: false,
    imageUrl:
      "https://images.unsplash.com/photo-1619119069152-a2b331eb392a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Platinum Grace Couple Bands",
    description:
      "Minimal platinum bands with soft curvature and clean polish, built as a premium pair for weddings and anniversaries.",
    price: 94000,
    category: "Platinum",
    stock: 6,
    soldCount: 5,
    bookedCount: 0,
    featured: false,
    imageUrl:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Emerald Drop Statement Earrings",
    description:
      "Gemstone earrings with emerald-toned drops and bright metalwork created for elevated festive and evening styling.",
    price: 78500,
    category: "Gemstone",
    stock: 2,
    soldCount: 1,
    bookedCount: 0,
    featured: true,
    imageUrl:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Antique Filigree Bangles",
    description:
      "A richly textured antique-finish bangle pair featuring filigree-inspired detailing and heirloom-style visual depth.",
    price: 132000,
    category: "Antique",
    stock: 1,
    soldCount: 2,
    bookedCount: 0,
    featured: false,
    imageUrl:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Custom Name Pendant",
    description:
      "A personalized pendant concept for initials and names, designed as an entry-level custom jewellery showcase piece.",
    price: 16500,
    category: "Custom",
    stock: 8,
    soldCount: 7,
    bookedCount: 0,
    featured: false,
    imageUrl:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Rose Cut Diamond Nose Pin",
    description:
      "A compact diamond nose pin with rose-cut styling and lightweight comfort, ideal for everyday luxury wear.",
    price: 22000,
    category: "Diamond",
    stock: 0,
    soldCount: 0,
    bookedCount: 1,
    featured: false,
    imageUrl:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Heritage Lakshmi Coin Necklace",
    description:
      "A heritage-inspired gold necklace with coin motifs and ceremonial character for weddings, poojas, and family celebrations.",
    price: 246000,
    category: "Gold",
    stock: 0,
    soldCount: 5,
    bookedCount: 0,
    featured: true,
    imageUrl:
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1200&q=80",
  },
];

const upsertDemoProduct = async (productData) => {
  const existingProduct = await Product.findOne({ name: productData.name });

  if (existingProduct) {
    Object.assign(existingProduct, {
      ...productData,
      isActive: true,
    });
    await existingProduct.save();
    return { type: "updated", product: existingProduct };
  }

  const productId = await generateProductId();
  const qrCodeUrl = await generateQrCode(productId);

  const product = await Product.create({
    ...productData,
    productId,
    qrCodeUrl,
    isActive: true,
  });

  return { type: "created", product };
};

const run = async () => {
  try {
    await connectDB();

    const results = [];
    for (const productData of demoProducts) {
      const result = await upsertDemoProduct(productData);
      results.push(result);
    }

    const summary = results.reduce(
      (accumulator, item) => {
        accumulator[item.type] += 1;
        return accumulator;
      },
      { created: 0, updated: 0 }
    );

    console.log(
      JSON.stringify(
        {
          message: "Demo products seeded successfully",
          ...summary,
          products: results.map((item) => ({
            productId: item.product.productId,
            name: item.product.name,
            category: item.product.category,
            stock: item.product.stock,
            availabilityStatus: item.product.availabilityStatus,
          })),
        },
        null,
        2
      )
    );
  } catch (error) {
    console.error("Failed to seed demo products", error);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

run();


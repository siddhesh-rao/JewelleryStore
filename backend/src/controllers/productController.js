import Product from "../models/Product.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";
import { generateProductId } from "../utils/generateProductId.js";
import { generateQrCode } from "../utils/generateQrCode.js";
import { uploadImageBuffer } from "../services/uploadService.js";

const buildFilter = (query) => {
  const filter = { isActive: true };

  if (query.category && query.category !== "All") {
    filter.category = query.category;
  }

  if (query.minPrice !== undefined || query.maxPrice !== undefined) {
    filter.price = {};

    if (query.minPrice !== undefined) {
      filter.price.$gte = query.minPrice;
    }

    if (query.maxPrice !== undefined) {
      filter.price.$lte = query.maxPrice;
    }
  }

  if (query.featured !== undefined) {
    filter.featured = query.featured;
  }

  if (query.search) {
    filter.$or = [
      { name: { $regex: query.search, $options: "i" } },
      { description: { $regex: query.search, $options: "i" } },
      { productId: { $regex: query.search, $options: "i" } },
    ];
  }

  if (query.availability === "Available") {
    filter.stock = { ...(filter.stock || {}), $gt: 0 };
  }

  if (query.availability === "Booked") {
    filter.stock = 0;
    filter.bookedCount = { $gt: 0 };
  }

  if (query.availability === "Sold Out") {
    filter.stock = 0;
    filter.bookedCount = 0;
  }

  return filter;
};

const buildSort = (sort) => {
  switch (sort) {
    case "price-asc":
      return { price: 1 };
    case "price-desc":
      return { price: -1 };
    case "name-asc":
      return { name: 1 };
    case "latest":
    default:
      return { createdAt: -1 };
  }
};

export const createProduct = asyncHandler(async (req, res) => {
  const payload = req.validated.body;
  const uploadedImageUrl = await uploadImageBuffer(req.file?.buffer, "raojewellers/products");
  const productId = await generateProductId();
  const qrCodeUrl = await generateQrCode(productId);

  const product = await Product.create({
    ...payload,
    productId,
    qrCodeUrl,
    imageUrl: uploadedImageUrl || payload.imageUrl || "",
  });

  res.status(201).json({
    success: true,
    data: product,
  });
});

export const getProducts = asyncHandler(async (req, res) => {
  const query = req.validated.query;
  const filter = buildFilter(query);
  const page = query.page;
  const limit = query.limit;
  const skip = (page - 1) * limit;

  const [products, total] = await Promise.all([
    Product.find(filter).sort(buildSort(query.sort)).skip(skip).limit(limit),
    Product.countDocuments(filter),
  ]);

  res.json({
    success: true,
    data: products,
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit) || 1,
    },
  });
});

export const getProductById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const product = await Product.findOne({
    isActive: true,
    $or: [{ _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }, { productId: id }],
  });

  if (!product) {
    throw new ApiError(404, "Product not found");
  }

  res.json({
    success: true,
    data: product,
  });
});

export const updateProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const payload = req.validated.body;
  const product = await Product.findById(id);

  if (!product || !product.isActive) {
    throw new ApiError(404, "Product not found");
  }

  const uploadedImageUrl = await uploadImageBuffer(req.file?.buffer, "raojewellers/products");

  Object.assign(product, {
    ...payload,
    imageUrl: uploadedImageUrl || payload.imageUrl || product.imageUrl,
  });

  await product.save();

  res.json({
    success: true,
    data: product,
  });
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product || !product.isActive) {
    throw new ApiError(404, "Product not found");
  }

  product.isActive = false;
  await product.save();

  res.json({
    success: true,
    message: "Product archived successfully",
  });
});

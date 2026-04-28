import Booking from "../models/Booking.js";
import Product from "../models/Product.js";
import { env } from "../config/env.js";
import asyncHandler from "../utils/asyncHandler.js";

const soldStatuses = ["Sold", "Delivered"];

const buildSalesAggregation = (groupId, projectLabel) => [
  {
    $match: {
      status: { $in: soldStatuses },
    },
  },
  {
    $project: {
      unitPrice: 1,
      soldAt: {
        $ifNull: ["$soldAt", "$updatedAt"],
      },
    },
  },
  {
    $group: {
      _id: groupId,
      revenue: { $sum: "$unitPrice" },
      unitsSold: { $sum: 1 },
    },
  },
  {
    $project: {
      _id: 0,
      label: projectLabel,
      revenue: 1,
      unitsSold: 1,
    },
  },
  {
    $sort: { label: 1 },
  },
];

export const getDashboardOverview = asyncHandler(async (_req, res) => {
  const [productCount, totalBookings, lowStockProducts, totalSales, topProducts] =
    await Promise.all([
      Product.countDocuments({ isActive: true }),
      Booking.countDocuments(),
      Product.find({
        isActive: true,
        stock: { $lte: env.lowStockThreshold },
      })
        .sort({ stock: 1, bookedCount: -1 })
        .limit(5),
      Booking.aggregate([
        {
          $match: {
            status: { $in: soldStatuses },
          },
        },
        {
          $group: {
            _id: null,
            revenue: { $sum: "$unitPrice" },
            unitsSold: { $sum: 1 },
          },
        },
      ]),
      Booking.aggregate([
        {
          $match: {
            status: { $in: soldStatuses },
          },
        },
        {
          $group: {
            _id: "$product",
            revenue: { $sum: "$unitPrice" },
            unitsSold: { $sum: 1 },
            productId: { $first: "$productId" },
          },
        },
        {
          $sort: { unitsSold: -1, revenue: -1 },
        },
        {
          $limit: 5,
        },
        {
          $lookup: {
            from: "products",
            localField: "_id",
            foreignField: "_id",
            as: "product",
          },
        },
        {
          $unwind: "$product",
        },
        {
          $project: {
            _id: 0,
            productId: 1,
            name: "$product.name",
            revenue: 1,
            unitsSold: 1,
          },
        },
      ]),
    ]);

  res.json({
    success: true,
    data: {
      totalProducts: productCount,
      totalBookings,
      totalRevenue: totalSales[0]?.revenue || 0,
      totalUnitsSold: totalSales[0]?.unitsSold || 0,
      lowStockProducts,
      topProducts,
    },
  });
});

export const getMonthlyAnalytics = asyncHandler(async (_req, res) => {
  const currentYear = new Date().getFullYear();
  const analytics = await Booking.aggregate([
    {
      $match: {
        status: { $in: soldStatuses },
        $expr: {
          $eq: [{ $year: { $ifNull: ["$soldAt", "$updatedAt"] } }, currentYear],
        },
      },
    },
    ...buildSalesAggregation(
      { month: { $month: "$soldAt" } },
      {
        $let: {
          vars: {
            monthNames: [
              "",
              "Jan",
              "Feb",
              "Mar",
              "Apr",
              "May",
              "Jun",
              "Jul",
              "Aug",
              "Sep",
              "Oct",
              "Nov",
              "Dec",
            ],
          },
          in: {
            $arrayElemAt: ["$$monthNames", "$_id.month"],
          },
        },
      }
    ),
  ]);

  res.json({
    success: true,
    data: analytics,
  });
});

export const getYearlyAnalytics = asyncHandler(async (_req, res) => {
  const analytics = await Booking.aggregate(
    buildSalesAggregation({ year: { $year: "$soldAt" } }, { $toString: "$_id.year" })
  );

  res.json({
    success: true,
    data: analytics,
  });
});

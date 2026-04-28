import ApiError from "./ApiError.js";

const revertStatus = (product, status) => {
  switch (status) {
    case "Booked":
      product.bookedCount = Math.max(0, product.bookedCount - 1);
      product.stock += 1;
      break;
    case "Sold":
      product.soldCount = Math.max(0, product.soldCount - 1);
      product.stock += 1;
      break;
    case "Delivered":
      product.soldCount = Math.max(0, product.soldCount - 1);
      product.stock += 1;
      break;
    default:
      break;
  }
};

const applyStatus = (product, status) => {
  switch (status) {
    case "Booked":
      if (product.stock <= 0) {
        throw new ApiError(400, "This product is no longer available for booking");
      }

      product.stock -= 1;
      product.bookedCount += 1;
      break;
    case "Sold":
      if (product.stock <= 0) {
        throw new ApiError(400, "This product is no longer available for sale");
      }

      product.stock -= 1;
      product.soldCount += 1;
      break;
    case "Delivered":
      if (product.stock <= 0) {
        throw new ApiError(400, "This product is no longer available for delivery");
      }

      product.stock -= 1;
      product.soldCount += 1;
      break;
    case "Cancelled":
      break;
    default:
      throw new ApiError(400, "Unsupported booking status");
  }
};

export const applyBookingTransition = (product, previousStatus, nextStatus) => {
  if (previousStatus === nextStatus) {
    return;
  }

  revertStatus(product, previousStatus);
  applyStatus(product, nextStatus);
};


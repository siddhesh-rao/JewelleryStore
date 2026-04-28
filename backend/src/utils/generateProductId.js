import Counter from "../models/Counter.js";

export const generateProductId = async () => {
  const counter = await Counter.findByIdAndUpdate(
    "productId",
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  return `JWL-${String(counter.seq).padStart(4, "0")}`;
};


import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  getProductById,
  getProducts,
  updateProduct,
} from "../controllers/productController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";
import { uploadSingleImage } from "../middleware/uploadMiddleware.js";
import { validate } from "../middleware/validate.js";
import {
  createProductSchema,
  productQuerySchema,
  updateProductSchema,
} from "../validators/productValidators.js";

const router = Router();

router.get("/", validate(productQuerySchema, "query"), getProducts);
router.get("/:id", getProductById);

router.use(protect, authorize("super-admin", "manager"));

router.post("/", uploadSingleImage, validate(createProductSchema), createProduct);
router.put("/:id", uploadSingleImage, validate(updateProductSchema), updateProduct);
router.delete("/:id", deleteProduct);

export default router;


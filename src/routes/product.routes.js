import { Router } from "express";
import { addProduct, deleteProduct, getAllProduct, getProduct, updateProduct } from "../controllers/product.controllers.js";


const router = Router();

router.post('/', addProduct);
router.get('/', getAllProduct);
router.get('/:id', getProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

export default router;


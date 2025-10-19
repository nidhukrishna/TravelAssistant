// routes/userRoutes.js
import express from "express";
import { addFavorite, addSearchHistory } from "../controllers/userController.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.post("/favorites", authMiddleware, addFavorite);
router.post("/search", authMiddleware, addSearchHistory);

export default router;

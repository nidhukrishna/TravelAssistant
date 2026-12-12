import express from "express";
import auth from "../middleware/auth.js";
import {
  createTrip,
  getTrips,
  addItemToDay,
  removeItemFromDay,
  deleteTrip,
} from "../controllers/tripController.js";

const router = express.Router();

router.use(auth);

router.post("/", createTrip);
router.get("/", getTrips);
router.post("/:id/items", addItemToDay);
router.delete("/:id/items/:dayNumber/:itemId", removeItemFromDay);
router.delete("/:id", deleteTrip);

export default router;

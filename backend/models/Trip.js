import mongoose from "mongoose";

const itineraryItemSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  category: {
    type: String,
    enum: ["event", "attraction", "hotel", "flight", "food", "note"],
    default: "attraction",
  },
  time: { type: String, default: "" },
  notes: { type: String, default: "" },
});

const daySchema = new mongoose.Schema({
  dayNumber: { type: Number, required: true },
  items: [itineraryItemSchema],
});

const tripSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    days: [daySchema],
  },
  { timestamps: true }
);

export default mongoose.model("Trip", tripSchema);

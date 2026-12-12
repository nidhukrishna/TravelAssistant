import Trip from "../models/Trip.js";

const getUserId = (req) => req.user?.id || req.user?._id || req.userId;

export const createTrip = async (req, res) => {
  try {
    const { title, city, startDate, endDate } = req.body;
    if (!title || !city || !startDate || !endDate) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    if (end < start) {
      return res.status(400).json({ message: "End date must be after start date." });
    }

    const totalDays = Math.min(
      Math.max(Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1, 1),
      30
    );

    const days = Array.from({ length: totalDays }, (_, i) => ({
      dayNumber: i + 1,
      items: [],
    }));

    const trip = await Trip.create({
      user: getUserId(req),
      title,
      city,
      startDate: start,
      endDate: end,
      days,
    });

    res.status(201).json(trip);
  } catch (err) {
    res.status(500).json({ message: "Failed to create trip", error: err.message });
  }
};

export const getTrips = async (req, res) => {
  try {
    const trips = await Trip.find({ user: getUserId(req) }).sort({ createdAt: -1 });
    res.json(trips);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch trips", error: err.message });
  }
};

export const addItemToDay = async (req, res) => {
  try {
    const { dayNumber, title, category, time, notes } = req.body;
    const trip = await Trip.findOne({ _id: req.params.id, user: getUserId(req) });

    if (!trip) return res.status(404).json({ message: "Trip not found" });

    let day = trip.days.find((d) => d.dayNumber === Number(dayNumber));
    if (!day) {
      trip.days.push({ dayNumber: Number(dayNumber), items: [] });
      day = trip.days[trip.days.length - 1];
    }

    day.items.push({ title, category, time, notes });
    await trip.save();

    res.status(201).json(trip);
  } catch (err) {
    res.status(500).json({ message: "Failed to add item", error: err.message });
  }
};

export const removeItemFromDay = async (req, res) => {
  try {
    const { id, dayNumber, itemId } = req.params;
    const trip = await Trip.findOne({ _id: id, user: getUserId(req) });

    if (!trip) return res.status(404).json({ message: "Trip not found" });

    const day = trip.days.find((d) => d.dayNumber === Number(dayNumber));
    if (!day) return res.status(404).json({ message: "Day not found" });

    day.items.pull(itemId);
    await trip.save();

    res.json(trip);
  } catch (err) {
    res.status(500).json({ message: "Failed to remove item", error: err.message });
  }
};

export const deleteTrip = async (req, res) => {
  try {
    const deleted = await Trip.findOneAndDelete({
      _id: req.params.id,
      user: getUserId(req),
    });
    if (!deleted) return res.status(404).json({ message: "Trip not found" });
    res.json({ message: "Trip deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete trip", error: err.message });
  }
};

// controllers/userController.js
import User from "../models/User.js";

export const addFavorite = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    const place = req.body; // expect { name, address, city, country, type, url }
    user.savedPlaces.push(place);
    await user.save();

    res.json({ savedPlaces: user.savedPlaces });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

export const addSearchHistory = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    user.searchHistory.push({ city: req.body.city });
    await user.save();

    res.json({ searchHistory: user.searchHistory });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

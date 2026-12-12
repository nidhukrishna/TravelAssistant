import { useEffect, useState } from "react";
import {
  getTrips,
  createTrip,
  addTripItem,
  removeTripItem,
  deleteTrip,
} from "../api/tripApi";

export default function TripsSection() {
  const [trips, setTrips] = useState([]);
  const [selectedTripId, setSelectedTripId] = useState(null);
  const [activeDay, setActiveDay] = useState(1);
  const [loading, setLoading] = useState(true);

  const [newTrip, setNewTrip] = useState({
    title: "",
    city: "",
    startDate: "",
    endDate: "",
  });

  const [newItem, setNewItem] = useState({
    title: "",
    category: "attraction",
    time: "",
    notes: "",
  });

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      const { data } = await getTrips();
      setTrips(data);
      if (data.length > 0 && !selectedTripId) {
        setSelectedTripId(data[0]._id);
      }
    } catch (err) {
      console.error("Error loading trips:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTrip = async (e) => {
    e.preventDefault();
    try {
      const { data } = await createTrip(newTrip);
      setTrips([data, ...trips]);
      setSelectedTripId(data._id);
      setActiveDay(1);
      setNewTrip({ title: "", city: "", startDate: "", endDate: "" });
    } catch (err) {
      alert(err.response?.data?.message || "Could not create trip");
    }
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!selectedTripId || !newItem.title.trim()) return;
    try {
      const { data } = await addTripItem(selectedTripId, {
        ...newItem,
        dayNumber: activeDay,
      });
      setTrips(trips.map((t) => (t._id === data._id ? data : t)));
      setNewItem({ title: "", category: "attraction", time: "", notes: "" });
    } catch (err) {
      console.error("Failed to add item:", err);
    }
  };

  const handleRemoveItem = async (itemId) => {
    try {
      const { data } = await removeTripItem(selectedTripId, activeDay, itemId);
      setTrips(trips.map((t) => (t._id === data._id ? data : t)));
    } catch (err) {
      console.error("Failed to remove item:", err);
    }
  };

  const handleDeleteTrip = async (tripId) => {
    if (!window.confirm("Delete this trip?")) return;
    try {
      await deleteTrip(tripId);
      const remaining = trips.filter((t) => t._id !== tripId);
      setTrips(remaining);
      setSelectedTripId(remaining[0]?._id || null);
      setActiveDay(1);
    } catch (err) {
      console.error("Failed to delete trip:", err);
    }
  };

  const selectedTrip = trips.find((t) => t._id === selectedTripId);
  const currentDayObj = selectedTrip?.days.find((d) => d.dayNumber === activeDay);

  if (loading) return <p className="text-gray-500">Loading your trips...</p>;

  return (
    <div className="space-y-6">
      {/* Create New Trip Form */}
      <form
        onSubmit={handleCreateTrip}
        className="grid grid-cols-1 md:grid-cols-5 gap-3 bg-white p-4 rounded-xl shadow-sm border"
      >
        <input
          type="text"
          placeholder="Trip Title (e.g. Tokyo 2026)"
          value={newTrip.title}
          onChange={(e) => setNewTrip({ ...newTrip, title: e.target.value })}
          className="border rounded-lg px-3 py-2 text-sm"
          required
        />
        <input
          type="text"
          placeholder="City"
          value={newTrip.city}
          onChange={(e) => setNewTrip({ ...newTrip, city: e.target.value })}
          className="border rounded-lg px-3 py-2 text-sm"
          required
        />
        <input
          type="date"
          value={newTrip.startDate}
          onChange={(e) => setNewTrip({ ...newTrip, startDate: e.target.value })}
          className="border rounded-lg px-3 py-2 text-sm"
          required
        />
        <input
          type="date"
          value={newTrip.endDate}
          onChange={(e) => setNewTrip({ ...newTrip, endDate: e.target.value })}
          className="border rounded-lg px-3 py-2 text-sm"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-blue-700"
        >
          + Create Trip
        </button>
      </form>

      {/* Trips List + Active Itinerary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sidebar: Saved Trips */}
        <div className="space-y-2">
          <h3 className="font-semibold text-gray-700">Saved Trips ({trips.length})</h3>
          {trips.length === 0 && (
            <p className="text-sm text-gray-500">No trips yet. Create one above!</p>
          )}
          {trips.map((trip) => (
            <div
              key={trip._id}
              onClick={() => {
                setSelectedTripId(trip._id);
                setActiveDay(1);
              }}
              className={`p-3 rounded-xl border cursor-pointer flex justify-between items-center ${
                trip._id === selectedTripId
                  ? "border-blue-600 bg-blue-50"
                  : "bg-white hover:bg-gray-50"
              }`}
            >
              <div>
                <p className="font-medium text-gray-900">{trip.title}</p>
                <p className="text-xs text-gray-500">
                  {trip.city} • {trip.days.length} day(s)
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteTrip(trip._id);
                }}
                className="text-xs text-red-500 hover:underline"
              >
                Delete
              </button>
            </div>
          ))}
        </div>

        {/* Main Panel: Day-by-Day Itinerary */}
        <div className="md:col-span-2 bg-white p-5 rounded-xl border shadow-sm">
          {!selectedTrip ? (
            <p className="text-gray-500 text-sm">Select a trip to build your itinerary.</p>
          ) : (
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b pb-3">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{selectedTrip.title}</h2>
                  <p className="text-sm text-gray-500">{selectedTrip.city}</p>
                </div>
              </div>

              {/* Day Tabs */}
              <div className="flex gap-2 overflow-x-auto pb-1">
                {selectedTrip.days.map((d) => (
                  <button
                    key={d.dayNumber}
                    onClick={() => setActiveDay(d.dayNumber)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap ${
                      activeDay === d.dayNumber
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Day {d.dayNumber}
                  </button>
                ))}
              </div>

              {/* Items for Active Day */}
              <div className="space-y-2">
                {currentDayObj?.items.length === 0 && (
                  <p className="text-sm text-gray-400 italic">
                    Nothing planned for Day {activeDay} yet.
                  </p>
                )}
                {currentDayObj?.items.map((item) => (
                  <div
                    key={item._id}
                    className="flex justify-between items-start p-3 bg-gray-50 rounded-lg border"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        {item.time && (
                          <span className="text-xs font-semibold text-blue-600">
                            {item.time}
                          </span>
                        )}
                        <span className="font-medium text-gray-900">{item.title}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-gray-200 text-gray-700 capitalize">
                          {item.category}
                        </span>
                      </div>
                      {item.notes && (
                        <p className="text-xs text-gray-600 mt-1">{item.notes}</p>
                      )}
                    </div>
                    <button
                      onClick={() => handleRemoveItem(item._id)}
                      className="text-xs text-red-500 hover:underline ml-3"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              {/* Add Item Form */}
              <form
                onSubmit={handleAddItem}
                className="grid grid-cols-1 sm:grid-cols-4 gap-2 pt-3 border-t"
              >
                <input
                  type="text"
                  placeholder="Activity or place..."
                  value={newItem.title}
                  onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                  className="sm:col-span-2 border rounded-lg px-3 py-2 text-sm"
                  required
                />
                <input
                  type="text"
                  placeholder="Time (e.g. 2:00 PM)"
                  value={newItem.time}
                  onChange={(e) => setNewItem({ ...newItem, time: e.target.value })}
                  className="border rounded-lg px-3 py-2 text-sm"
                />
                <select
                  value={newItem.category}
                  onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                  className="border rounded-lg px-3 py-2 text-sm"
                >
                  <option value="attraction">Attraction</option>
                  <option value="event">Event</option>
                  <option value="food">Food</option>
                  <option value="hotel">Hotel</option>
                  <option value="flight">Flight</option>
                  <option value="note">Note</option>
                </select>
                <input
                  type="text"
                  placeholder="Optional notes..."
                  value={newItem.notes}
                  onChange={(e) => setNewItem({ ...newItem, notes: e.target.value })}
                  className="sm:col-span-3 border rounded-lg px-3 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="bg-gray-900 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-gray-800"
                >
                  Add to Day {activeDay}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

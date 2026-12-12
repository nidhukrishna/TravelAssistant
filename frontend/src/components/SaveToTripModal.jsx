import { useEffect, useState } from "react";
import { getTrips, addTripItem } from "../api/tripApi";

export default function SaveToTripModal({ item, onClose }) {
  const [trips, setTrips] = useState([]);
  const [tripId, setTripId] = useState("");
  const [dayNumber, setDayNumber] = useState(1);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getTrips().then(({ data }) => {
      setTrips(data);
      if (data.length > 0) setTripId(data[0]._id);
    });
  }, []);

  const selectedTrip = trips.find((t) => t._id === tripId);

  const handleSave = async () => {
    if (!tripId) return;
    setSaving(true);
    try {
      await addTripItem(tripId, {
        title: item.title,
        category: item.category || "event",
        notes: item.notes || "",
        dayNumber,
      });
      onClose();
    } catch (err) {
      alert("Failed to save to trip");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-5 w-full max-w-md space-y-4 shadow-lg">
        <h3 className="text-lg font-bold">Save to Trip</h3>
        <p className="text-sm text-gray-600">{item.title}</p>

        {trips.length === 0 ? (
          <p className="text-sm text-red-500">
            Create a trip on your Profile page first!
          </p>
        ) : (
          <>
            <select
              value={tripId}
              onChange={(e) => {
                setTripId(e.target.value);
                setDayNumber(1);
              }}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            >
              {trips.map((t) => (
                <option key={t._id} value={t._id}>
                  {t.title} ({t.city})
                </option>
              ))}
            </select>

            <select
              value={dayNumber}
              onChange={(e) => setDayNumber(Number(e.target.value))}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            >
              {selectedTrip?.days.map((d) => (
                <option key={d.dayNumber} value={d.dayNumber}>
                  Day {d.dayNumber}
                </option>
              ))}
            </select>
          </>
        )}

        <div className="flex justify-end gap-2 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!tripId || saving}
            className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}

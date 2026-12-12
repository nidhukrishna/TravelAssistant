import axiosInstance from "./axiosInstance";

export const getTrips = () => axiosInstance.get("/trips");
export const createTrip = (data) => axiosInstance.post("/trips", data);
export const addTripItem = (tripId, item) =>
  axiosInstance.post(`/trips/${tripId}/items`, item);
export const removeTripItem = (tripId, dayNumber, itemId) =>
  axiosInstance.delete(`/trips/${tripId}/items/${dayNumber}/${itemId}`);
export const deleteTrip = (tripId) => axiosInstance.delete(`/trips/${tripId}`);

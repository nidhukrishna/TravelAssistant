// src/api/eventApi.js
import API from "./axiosinstance.js";

// Get events for a city (Ticketmaster proxy)
export const getEventsByCity = async (city) => {
  const res = await API.get(`/events/${city}`);
  return res.data;
};

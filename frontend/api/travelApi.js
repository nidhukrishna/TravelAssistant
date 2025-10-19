// src/api/travelApi.js
import API from "./axiosinstance.js";

// Get places for a given city
export const getPlacesByCity = async (city) => {
  const res = await API.get(`/travel/${city}`);
  return res.data;
};

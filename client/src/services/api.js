import axios from "axios";

const API = "http://localhost:5000/api";

export const getDoctors = () => axios.get(`${API}/doctors`);

export const getAppointments = () => axios.get(`${API}/appointments`);

export const bookAppointment = (data) =>
  axios.post(`${API}/appointments`, data);

export const registerUser = (data) =>
  axios.post(`${API}/auth/register`, data);

export const loginUser = (data) =>
  axios.post(`${API}/auth/login`, data);
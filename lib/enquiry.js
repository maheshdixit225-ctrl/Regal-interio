import { services } from "../content/services.js";

export const roomOptions = [...services.map((s) => s.one), services.length === 2 ? "Both" : "More than one"];
export const homeOptions = ["Apartment", "Villa or bungalow", "Another kind of home"];
export const stageOptions = ["Under construction", "Ready, not moved in", "Living there now"];

const LIMITS = { name: 80, phone: 24, city: 80, email: 120, notes: 1500 };
const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const pick = (v, options) => (options.includes(v) ? v : "");

export function readEnquiry(formData) {
  const get = (key) => formData.get(key);
  return {
    room: pick(get("room"), roomOptions),
    home: pick(get("home"), homeOptions),
    stage: pick(get("stage"), stageOptions),
    name: text(get("name"), LIMITS.name),
    phone: text(get("phone"), LIMITS.phone),
    city: text(get("city"), LIMITS.city),
    email: text(get("email"), LIMITS.email),
    notes: text(get("notes"), LIMITS.notes),
  };
}

// Used in the browser between steps and again on the server
export function validateEnquiry(values) {
  const errors = {};
  if (!values.room) errors.room = "Please choose a room.";
  if (!values.name) errors.name = "Please tell us your name.";
  const digits = values.phone.replace(/\D/g, "");
  if (!values.phone) errors.phone = "Please give a phone number so we can call you.";
  else if (digits.length < 10 || digits.length > 15 || /[^\d\s()+.-]/.test(values.phone))
    errors.phone = "Please check the number. It should have at least 10 digits.";
  if (!values.city) errors.city = "Please tell us which city the home is in.";
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Please check the email address, or leave it empty.";
  return errors;
}

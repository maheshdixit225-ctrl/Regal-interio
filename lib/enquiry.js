export const needOptions = ["Full home", "Kitchen", "Wardrobe", "Other rooms"];
export const homeOptions = ["Apartment", "Villa", "Bungalow", "Renovation"];
export const stageOptions = ["Under construction", "Ready, not moved in", "Living there now"];

const LIMITS = { name: 80, city: 80, email: 120, pin: 10, notes: 1500 };
const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const pick = (v, options) => (options.includes(v) ? v : "");

// The field shows +91. A number typed or filled in with its own country code is kept as it is.
export function readPhone(value) {
  const typed = text(value, 24);
  if (/[^\d\s()+.-]/.test(typed)) return { phone: typed, valid: false };
  let digits = typed.replace(/\D/g, "");
  if (typed.startsWith("+") && !digits.startsWith("91")) return { phone: `+${digits}`, valid: digits.length >= 8 && digits.length <= 15 };
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return { phone: digits && `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`.trim(), valid: digits.length === 10 };
}

export function readEnquiry(formData) {
  const get = (key) => formData.get(key);
  const { phone, valid } = readPhone(get("phone"));
  return {
    needs: formData.getAll("needs").filter((need) => needOptions.includes(need)),
    home: pick(get("home"), homeOptions),
    stage: pick(get("stage"), stageOptions),
    name: text(get("name"), LIMITS.name),
    phone,
    phoneValid: valid,
    city: text(get("city"), LIMITS.city),
    pin: text(get("pin"), LIMITS.pin).replace(/\s/g, ""),
    email: text(get("email"), LIMITS.email),
    notes: text(get("notes"), LIMITS.notes),
  };
}

// Used between steps and again before sending
export function validateEnquiry(values) {
  const errors = {};
  if (!values.needs.length) errors.needs = "Please choose at least one.";
  if (!values.name) errors.name = "Please tell us your name.";
  if (!values.phone) errors.phone = "Please give a phone number so we can call you.";
  else if (!values.phoneValid) errors.phone = "Please check the number. An Indian number has 10 digits after +91.";
  if (!values.city) errors.city = "Please tell us which city the home is in.";
  if (!values.pin) errors.pin = "Please give the PIN code of the home.";
  else if (!/^[1-9]\d{5}$/.test(values.pin)) errors.pin = "Please check the PIN code. It has 6 digits.";
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Please check the email address, or leave it empty.";
  return errors;
}

// The pop-up shows these beside the label, so that an error never makes the form taller than the screen
export function shortenErrors(errors, values) {
  const short = { name: "Please fill in", city: "Please fill in", phone: values.phone ? "Needs 10 digits" : "Please fill in", pin: values.pin ? "Needs 6 digits" : "Please fill in" };
  return Object.fromEntries(Object.entries(errors).map(([key, words]) => [key, short[key] ?? words]));
}

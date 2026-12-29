// Facts about the business. Anything unknown stays as TODO; `known()` keeps it off the page.
export const TODO = "TODO(client)";

export const known = (value) => (value && value !== TODO ? value : null);

export const site = {
  name: "Regal Interio",
  description: "Complete home interiors in India, designed and made by one studio. Kitchens and wardrobes are our specialities.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  phone: "+91 83071 12868",
  whatsapp: "918307112868", // digits only, with country code, e.g. "9198xxxxxxxx"
  email: "maheshdixit225@gmail.com",
  address: TODO, // one string, lines separated by commas
  hours: TODO, // e.g. "Monday to Saturday, 10 am to 7 pm"
  mapUrl: TODO, // a Google Maps link to the studio
  social: [], // e.g. [{ label: "Instagram", href: "https://..." }]
};

const phone = known(site.phone);
const whatsapp = known(site.whatsapp);
const email = known(site.email);

// Ready-made links, used in the top bar, menu, footer, forms and Contact page
export const contactLinks = [
  whatsapp && { kind: "whatsapp", label: "Message us on WhatsApp", short: "WhatsApp", href: `https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hello, I would like to talk about my home.")}` },
  phone && { kind: "phone", label: `Call ${phone}`, short: phone, href: `tel:${phone.replace(/[^\d+]/g, "")}` },
  email && { kind: "email", label: email, short: email, href: `mailto:${email}` },
].filter(Boolean);

// The consultation form is delivered by Web3Forms to the inbox this key was made for.
// The key is meant to be public: it can only send to that inbox.
export const formKey = "8eb781e6-0217-42e0-8d90-0f6c83ff3e15";

export const consultation = { label: "Book a consultation", href: "/contact" };

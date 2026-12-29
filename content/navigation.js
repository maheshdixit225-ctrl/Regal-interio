import { projects } from "./projects";

export const navigation = [
  { href: "/home-interiors", label: "Home interiors" },
  { href: "/kitchens", label: "Kitchens" },
  { href: "/wardrobes", label: "Wardrobes" },
  ...(projects.length ? [{ href: "/projects", label: "Projects" }] : []),
  { href: "/#materials", label: "Materials" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/studio", label: "The studio" },
];

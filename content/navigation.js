import { services } from "./services";
import { projects } from "./projects";

export const navigation = [
  ...services.map(({ slug, name }) => ({ href: `/${slug}`, label: name })),
  ...(projects.length ? [{ href: "/projects", label: "Projects" }] : []),
  { href: "/#materials", label: "Materials" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/studio", label: "The studio" },
  { href: "/#questions", label: "Questions" },
];

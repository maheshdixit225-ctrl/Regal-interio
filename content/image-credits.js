// Source and licence for every stock photograph. Shown at /image-credits, as the CC BY and CC BY-SA licences require.
const CC0 = { license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" };
const BY2 = { license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/" };
const SA3 = { license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" };
const SA4 = { license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" };
const commons = (file) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(" ", "_"))}`;
const graded = "Cropped and colour graded";

export const imageCredits = [
  { files: ["client-living-room", "client-kitchen-olive", "client-kitchen-charcoal", "client-wardrobe-smoked-glass", "client-wardrobe-end-shelves", "client-wardrobe-full-height", "client-wardrobe-gloss", "client-bedroom-taupe", "client-bedroom-green", "client-foyer-cream", "client-foyer-door", "client-dining-globe-lamp", "client-dining-square-lamp", "client-walk-in-island", "client-walk-in-mirror", "client-pooja-room", "client-kitchen-glossy", "client-kitchen-two-colours", "client-kitchen-classic", "client-studio", "client-vanity", "client-children-balloons", "client-children-twin", "client-study-green"], title: "Pictures of a living room, kitchens, wardrobes, bedrooms, entrance foyers, dining rooms, children's rooms, a study, a vanity and a pooja room", creator: "Supplied by Regal Interio", source: null, license: "Used as design ideas", licenseUrl: null, changes: "Cropped, with brand marks on objects covered" },
  { files: ["bedroom-walnut", "wardrobe-sliding", "wardrobe-hinged", "wardrobe-glass", "wardrobe-walk-in", "wardrobe-dresser", "wardrobe-walk-in-wide", "foyer-walnut", "pooja-jaali", "children-room"], title: "3D views of a bedroom, wardrobes, a foyer, a pooja unit and a children's room", creator: "Drawn for this website, with materials and props from Poly Haven (CC0)", source: null, license: "Regal Interio", licenseUrl: null, changes: "These are computer drawings, not photographs" },
  { files: ["kitchen-sage-island"], title: "A quartz worktop by Gemini Worktops", creator: "Oblackburn23", source: commons("A quartz worktop by Gemini Worktops.jpg"), ...SA4, changes: graded },
  { files: ["kitchen-white-marble"], title: "Countertop in a white kitchen", creator: "Rickson93", source: commons("Countertop in a white kitchen.jpg"), ...SA4, changes: graded },
  { files: ["kitchen-classic"], title: "Classic cabin", creator: "Plannerce", source: commons("Classic cabin.jpg"), ...SA4, changes: graded },
  { files: ["kitchen-open"], title: "8527-Brier-Dr-1", creator: "ChrisCaparro", source: commons("8527-Brier-Dr-1.jpg"), ...SA4, changes: graded },
  { files: ["kitchen-teal"], title: "Blue white kitchen interior (Unsplash)", creator: "NeONBRAND", source: commons("Blue white kitchen interior (Unsplash).jpg"), ...CC0, changes: graded },
  { files: ["kitchen-lit-counter"], title: "Blat kuchenny oświetlony taśmą LED 3000K", creator: "MickelPL", source: commons("Blat kuchenny oświetlony taśmą LED 3000K.jpg"), ...SA4, changes: graded },
  { files: ["kitchen-coffee-niche"], title: "Coffee station set up on a wooden counter in a modern kitchen showing coffee machines and organized jars", creator: "Shixart1985", source: commons("Coffee station set up on a wooden counter in a modern kitchen showing coffee machines and organized jars.jpg"), ...BY2, changes: graded },
  { files: ["living-room-garden"], title: "Beach House Bridgehampton (12)", creator: "Interior Designer Amy Lau", source: commons("Beach House Bridgehampton (12).jpg"), ...SA3, changes: graded },
  { files: ["study-teal"], title: "Biliothèque ALBI et bureau VOLGA", creator: "TEMAHOME President", source: commons("Biliothèque ALBI et bureau VOLGA.jpg"), ...SA4, changes: graded },
  { files: ["dining-teal-chairs"], title: "Modern dining area with stylish table and chairs in cozy interior design", creator: "Shixart1985", source: commons("Modern dining area with stylish table and chairs in cozy interior design.jpg"), ...BY2, changes: graded },
  { files: ["bathroom-twin-vanity"], title: "Bathroom of Khan Pool Suite in Amantaka luxury Resort & Hotel in Luang Prabang Laos", creator: "Basile Morin", source: commons("Bathroom of Khan Pool Suite in Amantaka luxury Resort & Hotel in Luang Prabang Laos.jpg"), ...SA4, changes: graded },
  { files: ["hero-kitchen-walnut"], title: "2024-09-28 ORM Offenburg 037", creator: "Ahmet Düz", source: commons("2024-09-28 ORM Offenburg 037.jpg"), ...SA4, changes: `${graded}; price labels and reflections removed` },
  { files: ["kitchen-lacquer"], title: "2025-04-30 Maimarkt MA 062", creator: "Ahmet Düz", source: commons("2025-04-30 Maimarkt MA 062.jpg"), ...SA4, changes: `${graded}; a label removed` },
  { files: ["wardrobe-full"], title: "Empty wooden wardrobe closeup", creator: "Shixart1985", source: commons("Empty wooden wardrobe closeup.jpg"), ...BY2, changes: graded },
  { files: ["dovetail-bench"], title: "Finished dovetail", creator: "Author named on the source page", source: commons("Finished dovetail.jpg"), ...SA3, changes: graded },
  { files: ["swatch-glass"], title: "Fluted shower glass wall in 20 Strada Icoanei, Bucharest (03)", creator: "Neoclassicism Enthusiast", source: commons("Fluted shower glass wall in 20 Strada Icoanei, Bucharest (03).jpg"), ...SA4, changes: graded },
  { files: ["fluted-glass"], title: "Fluted shower glass wall in 20 Strada Icoanei, Bucharest (05)", creator: "Neoclassicism Enthusiast", source: commons("Fluted shower glass wall in 20 Strada Icoanei, Bucharest (05).jpg"), ...SA4, changes: graded },
  { files: ["swatch-marble"], title: "20 Strada Icoanei, Bucharest (12)", creator: "Neoclassicism Enthusiast", source: commons("20 Strada Icoanei, Bucharest (12).jpg"), ...SA4, changes: graded },
  { files: ["cane-drawers", "swatch-cane"], title: "Chest of drawers with woven cane panels", creator: "Tilak Bahadur Karki", source: "https://wordpress.org/photos/photo/3836a0c172/", ...CC0, changes: graded },
  { files: ["swatch-brass"], title: "Brass vessels", creator: "Bigul Malayi", source: "https://wordpress.org/photos/photo/2026b09baf/", ...CC0, changes: graded },
  { files: ["swatch-walnut"], title: "Smoked Walnut Veneer", creator: "Poly Haven", source: "https://polyhaven.com/a/smoked_walnut_veneer", ...CC0, changes: "Turned, cropped and darkened" },
  { files: ["swatch-lacquer"], title: "Free kitchen interior design image", creator: "rawpixel", source: "https://www.rawpixel.com/image/5913547/image-public-domain-kitchen-red", ...CC0, changes: "Cropped to one drawer front, enlarged and darkened" },
];

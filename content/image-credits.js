// Source and licence for every stock photograph. Shown at /image-credits, as the CC BY and CC BY-SA licences require.
const CC0 = { license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" };
const BY2 = { license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/" };
const SA2 = { license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/" };
const SA3 = { license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" };
const SA4 = { license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" };
const PD = { license: "Public domain", licenseUrl: null };
const commons = (file) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(" ", "_"))}`;
const graded = "Cropped and colour graded";

export const imageCredits = [
  { files: ["hero-kitchen-walnut", "kitchen-walnut-wide", "kitchen-walnut-cabinet", "kitchen-marble-counter"], title: "2024-09-28 ORM Offenburg 037", creator: "Ahmet Düz", source: commons("2024-09-28 ORM Offenburg 037.jpg"), ...SA4, changes: `${graded}; price labels and reflections removed` },
  { files: ["kitchen-copper"], title: "2025-04-30 Maimarkt MA 065", creator: "Ahmet Düz", source: commons("2025-04-30 Maimarkt MA 065.jpg"), ...SA4, changes: graded },
  { files: ["kitchen-lacquer"], title: "2025-04-30 Maimarkt MA 062", creator: "Ahmet Düz", source: commons("2025-04-30 Maimarkt MA 062.jpg"), ...SA4, changes: `${graded}; a label removed` },
  { files: ["wardrobe-door", "wardrobe-full", "wardrobe-shelves"], title: "Empty wooden wardrobe closeup", creator: "Shixart1985", source: commons("Empty wooden wardrobe closeup.jpg"), ...BY2, changes: graded },
  { files: ["dovetail"], title: "My first handcut dovetails!", creator: "Damien Pollet", source: commons("My first handcut dovetails!.jpg"), ...SA2, changes: graded },
  { files: ["dovetail-bench"], title: "Finished dovetail", creator: "Author named on the source page", source: commons("Finished dovetail.jpg"), ...SA3, changes: graded },
  { files: ["handles"], title: "Kitchen cabinet hardware 2009", creator: "Tomwsulcer", source: commons("Kitchen cabinet hardware 2009.jpg"), ...PD, changes: graded },
  { files: ["swatch-glass"], title: "Fluted shower glass wall in 20 Strada Icoanei, Bucharest (03)", creator: "Neoclassicism Enthusiast", source: commons("Fluted shower glass wall in 20 Strada Icoanei, Bucharest (03).jpg"), ...SA4, changes: graded },
  { files: ["fluted-glass"], title: "Fluted shower glass wall in 20 Strada Icoanei, Bucharest (05)", creator: "Neoclassicism Enthusiast", source: commons("Fluted shower glass wall in 20 Strada Icoanei, Bucharest (05).jpg"), ...SA4, changes: graded },
  { files: ["swatch-marble"], title: "20 Strada Icoanei, Bucharest (12)", creator: "Neoclassicism Enthusiast", source: commons("20 Strada Icoanei, Bucharest (12).jpg"), ...SA4, changes: graded },
  { files: ["cane-drawers", "swatch-cane"], title: "Chest of drawers with woven cane panels", creator: "Tilak Bahadur Karki", source: "https://wordpress.org/photos/photo/3836a0c172/", ...CC0, changes: graded },
  { files: ["swatch-brass"], title: "Brass vessels", creator: "Bigul Malayi", source: "https://wordpress.org/photos/photo/2026b09baf/", ...CC0, changes: graded },
  { files: ["kerala-door"], title: "Traditional wooden doorway, Kerala", creator: "Bigul Malayi", source: "https://wordpress.org/photos/photo/9206a45104/", ...CC0, changes: graded },
  { files: ["panel-brass"], title: "Dark wood panelling and lamp", creator: "aniruddhakashid", source: "https://wordpress.org/photos/photo/1496ac0a66/", ...CC0, changes: graded },
  { files: ["swatch-walnut"], title: "Smoked Walnut Veneer", creator: "Poly Haven", source: "https://polyhaven.com/a/smoked_walnut_veneer", ...CC0, changes: "Turned, cropped and darkened" },
  { files: ["swatch-lacquer"], title: "Free kitchen interior design image", creator: "rawpixel", source: "https://www.rawpixel.com/image/5913547/image-public-domain-kitchen-red", ...CC0, changes: "Cropped to one drawer front, enlarged and darkened" },
  { files: ["home-hall-doorway", "dining-hall", "entrance-screen"], title: "Modern home dining room", creator: "jubybivin", source: "https://wordpress.org/photos/photo/3646b01489/", ...CC0, changes: graded },
  { files: ["living-room-lamps"], title: "Four glowing brass table lamps", creator: "Mohammed Kateregga", source: "https://wordpress.org/photos/photo/9566aceb87/", ...CC0, changes: graded },
  { files: ["bedroom-headboard"], title: "Bedroom with a textured headboard", creator: "Pritam Sonone", source: "https://wordpress.org/photos/photo/1276a00258/", ...CC0, changes: graded },
  { files: ["bathroom-mirror"], title: "Illuminated bathroom mirror", creator: "Michael Burridge", source: "https://wordpress.org/photos/photo/27661f80f3/", ...CC0, changes: graded },
  { files: ["carved-teak-door"], title: "Carved teak wooden panel", creator: "Bigul Malayi", source: "https://wordpress.org/photos/photo/7996992179/", ...CC0, changes: graded },
  { files: ["study-shelves"], title: "Bookshelf with books organised by colour", creator: "ChrisEdwardsCE", source: "https://wordpress.org/photos/photo/1906322013/", ...CC0, changes: graded },
  { files: ["children-bunk"], title: "Modern bedroom with bunked bed and small table with chairs next to a tv on the wall", creator: "Shixart1985", source: commons("Modern bedroom with bunked bed and small table with chairs next to a tv on the wall.jpg"), ...BY2, changes: graded },
  { files: ["headboard-timber"], title: "Modern bedroom design with wooden mountain headboard in cozy space", creator: "Shixart1985", source: commons("Modern bedroom design with wooden mountain headboard in cozy space.jpg"), ...BY2, changes: graded },
];

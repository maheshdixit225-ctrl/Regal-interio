// Every photograph on the site. All are licensed stock until real Regal Interio photographs arrive.
// `concept: true` puts "Design concept" beside the picture. Remove it only for completed Regal Interio work.
const stock = (file, width, height, alt) => ({ src: `/images/${file}.jpg`, width, height, alt, concept: true });
const swatch = (file, width, height, alt) => ({ src: `/images/${file}.jpg`, width, height, alt, concept: false });

export const images = {
  heroKitchen: stock("hero-kitchen-walnut", 1333, 2800, "A walnut kitchen with lit glass cabinets above a dark veined marble counter"),
  kitchenWide: stock("kitchen-walnut-wide", 2400, 1521, "A wall of walnut cabinets with lit glass fronts, a marble splashback and a black tap"),
  kitchenCabinet: stock("kitchen-walnut-cabinet", 1500, 1271, "Glass-fronted walnut wall cabinets lit from inside, holding wine glasses"),
  kitchenMarble: stock("kitchen-marble-counter", 1500, 1529, "Dark veined marble running up the wall and along the counter of a kitchen"),
  kitchenCopper: stock("kitchen-copper", 1700, 2061, "A dark kitchen island with a copper sink and tap, and tall cabinets behind"),
  kitchenLacquer: stock("kitchen-lacquer", 1330, 1900, "A kitchen island with plain deep brown lacquered fronts and a brass-coloured rail"),
  wardrobeDoor: stock("wardrobe-door", 1500, 3150, "An open wardrobe with lit shelves above a hanging rail and drawers below"),
  wardrobeFull: stock("wardrobe-full", 1600, 2397, "A finished wardrobe with a glass door, lit shelves, a hanging rail and drawers"),
  wardrobeShelves: stock("wardrobe-shelves", 1500, 1257, "Three lit shelves and a wooden hanging rail inside a wardrobe"),
  dovetail: stock("dovetail", 1200, 1163, "Two pieces of oak joined at the corner with small hand-cut dovetails"),
  dovetailBench: stock("dovetail-bench", 1400, 1087, "A large dovetail joint in pale hardwood on a workbench"),
  handles: stock("handles", 1600, 845, "Wooden drawer fronts fitted with many different metal handles"),
  caneDrawers: stock("cane-drawers", 1800, 1436, "A chest of drawers in dark wood with woven cane panels"),
  flutedGlass: stock("fluted-glass", 1500, 1069, "The corner of a fluted glass panel held in a slim metal frame"),
  brassPanel: stock("panel-brass", 1500, 1332, "Dark panelling with fine brass inlay and a brass wall lamp"),
  keralaDoor: { ...stock("kerala-door", 1400, 2940, "A dark timber double door with brass straps, inside a historic house in Kerala"), concept: false },
  swatchWalnut: swatch("swatch-walnut", 1200, 1755, ""),
  swatchLacquer: swatch("swatch-lacquer", 800, 800, ""),
  swatchGlass: swatch("swatch-glass", 900, 1200, ""),
  swatchBrass: swatch("swatch-brass", 850, 1050, ""),
  swatchMarble: swatch("swatch-marble", 1000, 958, ""),
  swatchCane: swatch("swatch-cane", 900, 442, ""),
};

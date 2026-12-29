// Every photograph on the site. All are licensed stock until real Regal Interio photographs arrive.
// They show ideas, not finished work by the studio; /image-credits and the footer say so.
const stock = (file, width, height, alt) => ({ src: `/images/${file}.jpg`, width, height, alt });
const swatch = (file, width, height, alt) => ({ src: `/images/${file}.jpg`, width, height, alt });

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
  keralaDoor: stock("kerala-door", 1400, 2940, "A dark timber double door with brass straps, inside a historic house in Kerala"),
  homeHall: stock("home-hall-doorway", 1333, 2800, "A bright double-height home with a dining table, hanging lamps, a staircase and a doorway to the next room"),
  diningHall: stock("dining-hall", 2200, 1349, "An open dining hall with green chairs, marble floor, a wooden ceiling panel and a view through to the next room"),
  entranceScreen: stock("entrance-screen", 1300, 1660, "A copper-coloured screen with fluted glass and cane, beside an entrance with a wooden cabinet"),
  livingRoom: stock("living-room-lamps", 2000, 1320, "A living room in the evening, with a blue velvet sofa and four brass lamps glowing against panelled walls"),
  bedroom: stock("bedroom-headboard", 2000, 1570, "A bedroom with a dark wood bed, an arched panelled headboard and a patterned rug"),
  bathMirror: stock("bathroom-mirror", 1300, 2155, "A bathroom basin below a mirror lit on all sides, against green and cream mosaic tiles"),
  carvedTeak: stock("carved-teak-door", 1300, 2046, "A carved teak door panel with an elephant and lotus border"),
  childrenBunk: stock("children-bunk", 1800, 1502, "A bright room with a dark wooden bunk bed and a small table with two chairs"),
  headboardTimber: stock("headboard-timber", 1800, 1335, "A bed with a headboard made of patterned timber in three peaks, and a hanging light on each side"),
  studyShelves: stock("study-shelves", 1300, 1733, "Wooden bookshelves with books arranged by colour, in front of a stone wall"),
  swatchWalnut: swatch("swatch-walnut", 1200, 1755, ""),
  swatchLacquer: swatch("swatch-lacquer", 800, 800, ""),
  swatchGlass: swatch("swatch-glass", 900, 1200, ""),
  swatchBrass: swatch("swatch-brass", 850, 1050, ""),
  swatchMarble: swatch("swatch-marble", 1000, 958, ""),
  swatchCane: swatch("swatch-cane", 900, 442, ""),
};

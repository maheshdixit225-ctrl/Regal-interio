// Every picture on the site: pictures sent by the client (client-*), licensed stock photographs and 3D views drawn for this website
// (scripts/render-rooms.py), until photographs of real Regal Interio homes arrive.
// They show ideas, not finished work by the studio; /image-credits and the footer say so.
const stock = (file, width, height, alt) => ({ src: `/images/${file}.jpg`, width, height, alt });
const view = stock;
const swatch = (file, width, height, alt) => ({ src: `/images/${file}.jpg`, width, height, alt });

export const images = {
  // Sent by the client
  kitchenOlive: stock("client-kitchen-olive", 736, 1308, "An olive green kitchen with brass handles, a lit glass corner cabinet and dark wood counters"),
  kitchenCharcoal: stock("client-kitchen-charcoal", 735, 720, "A charcoal kitchen with panelled doors, lit glass cabinets, a stone-topped island and a long glass lamp"),
  wardrobeSmoked: stock("client-wardrobe-smoked-glass", 736, 1104, "A black-framed wardrobe with smoked glass doors, lit rails and walnut drawers beside a bed"),
  wardrobeEndShelves: stock("client-wardrobe-end-shelves", 736, 589, "A cream wardrobe with lit glass sections in the middle and curved open shelves at the end"),
  wardrobeFullHeight: stock("client-wardrobe-full-height", 705, 893, "A pale wardrobe up to the ceiling with long black handles, a lit glass section and dark drawers"),
  wardrobeGloss: stock("client-wardrobe-gloss", 734, 1300, "A glossy cream and black wardrobe with a lit glass section and a rounded display unit"),
  livingGold: stock("client-living-room", 736, 920, "A cream and gold living room with two sofas, a marble TV wall and a lit layered ceiling"),
  bedroomGreen: stock("client-bedroom-green", 513, 630, "A bedroom with a sage green bed, a round lit wall panel with leaves and slatted wood"),
  bedroomTaupe: stock("client-bedroom-taupe", 736, 736, "A bedroom with a taupe and brass bed, a round lit marble panel and ring-shaped hanging lamps"),
  foyerDoor: stock("client-foyer-door", 736, 1308, "An entrance with a slatted front door, a seat, a lit Ganesha niche and a shoe cabinet"),
  foyerCream: stock("client-foyer-cream", 736, 794, "A cream entrance with a round lit Ganesha shelf above a shoe cabinet and a small seat"),
  diningSquareLamp: stock("client-dining-square-lamp", 736, 1104, "A dark wood dining table with six cream chairs under a lamp of stacked square frames"),
  diningGlobeLamp: stock("client-dining-globe-lamp", 736, 1104, "A dining table laid for six with beige chairs, glass globe lamps and a lit crockery unit"),
  walkInIsland: stock("client-walk-in-island", 1080, 934, "A walk-in wardrobe with cream doors, lit smoked glass sections and a walnut island with a glass top"),
  walkInMirror: stock("client-walk-in-mirror", 1080, 936, "A walk-in wardrobe with an island of drawers, a round lit mirror over a dresser and bronze glass doors"),
  poojaRoom: stock("client-pooja-room", 736, 1104, "A pooja room with three white and gold idols on a stone platform, a carved Om panel, brass bells and lamps"),
  kitchenGlossy: stock("client-kitchen-glossy", 1056, 1036, "A glossy cream kitchen with a long island, a marble top and strips of light under the wall units"),
  kitchenTwoColours: stock("client-kitchen-two-colours", 1056, 1001, "A U-shaped kitchen with matt grey wall units, wood grain base units and a dark marble splashback"),
  kitchenCream: stock("client-kitchen-classic", 736, 1104, "A classic cream kitchen with a carved island, a stone top and a crystal chandelier"),
  studioKitchen: stock("client-studio", 1080, 1070, "A pale wood kitchen opening to a dining table with green chairs, a glass-fronted cabinet and open corner shelves"),
  vanityStone: stock("client-vanity", 736, 736, "A hanging dark vanity with a grey stone top, brass handles, open shelves and a lit mirror cabinet"),
  childrenBalloons: stock("client-children-balloons", 736, 736, "A children's room with a wall of mountains and hot-air balloons, a cream bed and a round moon and bear ceiling light"),
  childrenTwin: stock("client-children-twin", 735, 1105, "A shared children's room with a green bed and a pink bed, lit arches and a study table for two between them"),
  studyGreen: stock("client-study-green", 736, 1104, "A sage green study with a floating desk, fluted glass cabinets and a window seat with storage"),
  // Kitchens
  kitchenSage: stock("kitchen-sage-island", 2600, 1623, "A sage green kitchen with a long white island, wooden stools and glass globe lamps"),
  kitchenWhite: stock("kitchen-white-marble", 2200, 1467, "A white kitchen with a marble wall, a stone-clad island and a herringbone wood floor"),
  kitchenClassic: stock("kitchen-classic", 2000, 1500, "A classic pale kitchen with panelled doors, glass-fronted units and a lit ceiling recess"),
  kitchenOpen: stock("kitchen-open", 2200, 1491, "An open kitchen with a white island and orange chairs beside a garden window"),
  kitchenTeal: stock("kitchen-teal", 2200, 1437, "A white and teal family kitchen with a dining counter and hanging lamps"),
  kitchenLit: stock("kitchen-lit-counter", 2000, 1500, "A dark kitchen corner with a strip of warm light under the wall units and a wooden counter"),
  kitchenCoffee: stock("kitchen-coffee-niche", 2000, 1331, "A coffee corner in a black kitchen, with a lit wooden back panel and small shelves"),
  // Wardrobes
  wardrobeSliding: view("wardrobe-sliding", 1800, 1800, "A sliding wardrobe with slatted walnut doors, a bronze mirror band and a lit hanging section"),
  wardrobeHinged: view("wardrobe-hinged", 1800, 1800, "A green wardrobe up to the ceiling with panelled doors, brass handles and an open tower for shoes and bags"),
  wardrobeGlass: view("wardrobe-glass", 1800, 1800, "A lit walnut wardrobe behind brass-framed glass doors, between fluted cream shutters"),
  wardrobeWalkIn: view("wardrobe-walk-in", 1800, 1800, "A walk-in wardrobe in walnut with lit shelves and an island of drawers"),
  wardrobeDresser: view("wardrobe-dresser", 1800, 1800, "Teak and cream wardrobe doors on both sides of a dresser with a round lit mirror"),
  wardrobeWalkInWide: view("wardrobe-walk-in-wide", 2400, 1350, "A walk-in wardrobe with walnut units on three sides, clothes in order and an island in the middle"),
  // Rooms
  livingGarden: stock("living-room-garden", 2600, 1614, "A bright living room with pale sofas, green chairs, a tall wooden cabinet and garden windows"),
  bedroomWalnut: view("bedroom-walnut", 2400, 1350, "A bedroom with a padded headboard between slatted walnut panels, hanging globe lamps and a cream wardrobe"),
  diningTeal: stock("dining-teal-chairs", 2200, 1835, "A wooden dining table laid for four, with teal velvet chairs and a slatted oak panel behind"),
  bathTwin: stock("bathroom-twin-vanity", 2200, 1467, "A bathroom with two dark wood vanities, tall mirrors and wall lamps"),
  studyTeal: stock("study-teal", 2200, 1414, "A study with a teal wall, open white bookshelves, a sofa and a desk by the window"),
  foyerWalnut: view("foyer-walnut", 1800, 1800, "An entrance with a hanging walnut shoe cabinet, a round lit mirror and slatted panelling"),
  poojaJaali: view("pooja-jaali", 1800, 1800, "A teak pooja unit with a lit white jaali, a stone platform, brass lamps and a marigold garland"),
  childrenRoom: view("children-room", 1800, 1800, "A children's room with a day bed over drawers, house-shaped shelves and a study table"),
  // Details and earlier photographs
  heroKitchen: stock("hero-kitchen-walnut", 1333, 2800, "A walnut kitchen with lit glass cabinets above a dark veined marble counter"),
  kitchenLacquer: stock("kitchen-lacquer", 1330, 1900, "A kitchen island with plain deep brown lacquered fronts and a brass-coloured rail"),
  wardrobeFull: stock("wardrobe-full", 1600, 2397, "A finished wardrobe with a glass door, lit shelves, a hanging rail and drawers"),
  dovetailBench: stock("dovetail-bench", 1400, 1087, "A large dovetail joint in pale hardwood on a workbench"),
  caneDrawers: stock("cane-drawers", 1800, 1436, "A chest of drawers in dark wood with woven cane panels"),
  flutedGlass: stock("fluted-glass", 1500, 1069, "The corner of a fluted glass panel held in a slim metal frame"),
  swatchWalnut: swatch("swatch-walnut", 1200, 1755, ""),
  swatchLacquer: swatch("swatch-lacquer", 800, 800, ""),
  swatchGlass: swatch("swatch-glass", 900, 1200, ""),
  swatchBrass: swatch("swatch-brass", 850, 1050, ""),
  swatchMarble: swatch("swatch-marble", 1000, 958, ""),
  swatchCane: swatch("swatch-cane", 900, 442, ""),
};

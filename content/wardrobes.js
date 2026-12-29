import { images } from "./images";

export const wardrobes = {
  title: "Wardrobes",
  description: "Sliding, hinged and walk-in wardrobes, planned from the inside out for sarees, shoes, jewellery and luggage.",
  heading: "Open the doors",
  lead: "A wardrobe is judged from the inside. Choose what you need to keep, and see where it goes.",

  sections: [
    { id: "hanging", name: "Long hanging", text: "Lehengas, sherwanis and long coats need a clear drop of 5 ft (1520 mm). The rail carries its load at both ends and the middle." },
    { id: "sarees", name: "Sarees", text: "Shallow shelves, each 8 inches (200 mm) apart, so no stack grows tall enough to crush the silk at the bottom." },
    { id: "drawers", name: "Drawers", text: "Deep ones below for knitwear and bedding, slimmer ones above for what you reach for daily." },
    { id: "jewellery", name: "Jewellery", text: "A shallow, lined tray at waist height, divided for bangles and sets. It can sit behind a lock." },
    { id: "shoes", name: "Shoes", text: "Sloped shelves near the floor, with gaps at the back so that air can move." },
    { id: "luggage", name: "Luggage", text: "A loft 2 ft (600 mm) high across the top holds suitcases and razais, away from daily use." },
  ],

  typesHeading: "Three ways in",
  typesLead: "The space in front of the wardrobe decides most of it. Measure from the wall to the edge of the bed before you choose.",
  types: [
    { name: "Sliding", image: images.flutedGlass,
      text: "The doors need no floor space to open, so the bed can stand closer. You see one half of the wardrobe at a time.",
      space: "Allow 26 inches (660 mm) of depth, including the tracks." },
    { name: "Hinged", image: images.wardrobeFull,
      text: "Everything is in view at once, and the inside of each door can hold a mirror or ties. It suits panelled and cane fronts.",
      space: "Allow 24 inches (600 mm) of depth, and 3 ft (900 mm) clear in front." },
    { name: "Walk-in", image: images.wardrobeShelves,
      text: "A room of its own, so shutters become optional. Good lighting matters more here than anywhere else.",
      space: "From 6 ft by 6 ft (1800 by 1800 mm) with units along two walls." },
  ],

  reachHeading: "Everything at the right height",
  reachLead: "What you use daily should need neither a stool nor a bent back.",
  // Millimetres from the floor to the top of each zone
  reach: [
    { name: "Loft", top: "9 ft (2740 mm)", size: 610, text: "Suitcases, razais and wedding outfits. Closed doors keep the dust off." },
    { name: "Upper shelves", top: "7 ft (2130 mm)", size: 330, text: "Handbags and folded woollens, reached with a raised arm." },
    { name: "Daily zone", top: "6 ft (1800 mm)", size: 1200, text: "Hanging clothes, sarees, jewellery and the drawers you open every morning. This is the best space in the wardrobe, so it is planned first." },
    { name: "Low zone", top: "2 ft (600 mm)", size: 600, text: "Shoes, deep drawers and the locker. Pull-outs work better than shelves here, because you look down into them." },
  ],

  frontsHeading: "Choosing the fronts",
  frontsImage: images.caneDrawers,
  frontsDetail: images.brassPanel,
  fronts: [
    ["Veneer", "Grain matched across the doors, so the wardrobe reads as one piece of wood."],
    ["Cane", "Lets air through. Backed with cloth or board if you would rather not see inside."],
    ["Fluted glass", "Hides the clothes but lets the light inside show."],
    ["Mirror", "Makes a narrow bedroom feel wider and saves a separate dressing mirror."],
    ["Lacquer", "Any colour, with no visible joints. Good for a wardrobe that should disappear into the wall."],
  ],

  countHeading: "Count first, then plan",
  countLead: "Rough figures to help you work out how much space your clothes really need.",
  count: [
    ["Shirts and kurtas", "10 to 12 on each foot (300 mm) of rail"],
    ["Suits, sherwanis and lehengas", "4 to 6 on each foot (300 mm) of rail"],
    ["Folded sarees", "6 to 8 in one stack, on a shelf 14 in (350 mm) wide"],
    ["Folded trousers and jeans", "8 to 10 in a stack 12 in (300 mm) high"],
    ["Shoes", "One pair for every 9 in (230 mm) of shelf"],
    ["Cabin suitcase", "A space 16 in wide, 10 in deep and 22 in long (400 x 250 x 560 mm)"],
  ],

  questionsHeading: "Wardrobe questions",
  questions: [
    { q: "Sliding or hinged doors?", a: "If there is less than 3 ft (900 mm) between the wardrobe and the bed, choose sliding. If there is more, hinged doors let you see everything at once and give you the back of each door for a mirror or hooks." },
    { q: "Should the wardrobe go up to the ceiling?", a: "Usually, yes. It gives you a loft and leaves no ledge for dust. A small filler piece at the top is shaped to the ceiling, which is rarely level." },
    { q: "Do I need lights inside?", a: "They help most in deep or dark-coloured wardrobes. Strips set into the shelves light the clothes and not your eyes. A sensor switches them on when the door opens. Wiring must be planned before the wardrobe is fixed." },
    { q: "Can a wardrobe include a dresser or a study table?", a: "Yes. A dresser needs about 3 ft (900 mm) of width, a mirror with light on both sides, and a socket for the hair dryer. A table needs at least 20 in (500 mm) of depth." },
  ],

  noteHeading: "Made for our weather",
  note: "Monsoon damp and summer dust are the real enemies of a wardrobe. Back panels stand off outer walls, edges are sealed on all four sides, and brush strips close the gap between sliding doors. In a damp room, we suggest cane or louvred fronts so that the clothes can breathe.",
};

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

  frontsHeading: "Choosing the fronts",
  frontsImage: images.wardrobeWalkInWide,
  frontsDetail: images.wardrobeGlass,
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
};

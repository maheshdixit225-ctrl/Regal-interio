import { images } from "./images";

export const kitchens = {
  title: "Kitchens",
  description: "Kitchen layouts, storage, hardware and finishes, designed for Indian cooking and made to the measurements of your home.",
  heading: "Kitchens that know how you cook",
  lead: "Tadka at the hob, dough on the counter, three people looking for the same spoon. We plan for the real day and then make it beautiful.",
  image: images.kitchenWide,

  layoutsHeading: "Six plans, drawn to one scale",
  layoutsLead: "Every kitchen is a version of one of these. Compare the space each one needs with the room you have.",
  // Millimetres. Counters are [x, y, width, depth] from the top left corner of the room.
  layouts: [
    { name: "L-shaped", room: [3000, 2700], counters: [[0, 0, 3000, 600], [0, 600, 600, 2100]], sink: [1500, 300, 0], hob: [300, 1700, 90], fridge: [2350, 0, 650, 600],
      suits: "Most apartments, and any kitchen that opens to a dining table. Two free sides leave room for a second cook.",
      space: "About 10 ft by 9 ft (3000 by 2700 mm)." },
    { name: "U-shaped", room: [3000, 3000], counters: [[0, 0, 3000, 600], [0, 600, 600, 2400], [2400, 600, 600, 2400]], sink: [1500, 300, 0], hob: [300, 1900, 90], fridge: [2400, 2350, 600, 650],
      suits: "Families who cook every day and store in bulk. It gives the most counter for its floor area.",
      space: "At least 10 ft (3000 mm) wide, so 6 ft (1800 mm) stays clear between the arms." },
    { name: "Parallel", room: [2400, 3300], counters: [[0, 0, 600, 3300], [1800, 0, 600, 3300]], sink: [300, 1100, 90], hob: [2100, 1700, 90], fridge: [0, 2650, 600, 650],
      suits: "Long, narrow rooms and serious cooks. Wet work stays on one side and fire on the other.",
      space: "At least 8 ft (2400 mm) wide, with 4 ft (1200 mm) between the counters." },
    { name: "Island", room: [4200, 3900], counters: [[0, 0, 4200, 600], [1200, 1750, 1900, 900]], sink: [1300, 300, 0], hob: [2150, 2200, 0], fridge: [3550, 0, 650, 600],
      suits: "Open homes where people gather around the cooking. Often paired with a separate utility for heavy work.",
      space: "About 14 ft by 13 ft (4200 by 3900 mm), with at least 3 ft 6 in (1070 mm) clear on every side." },
    { name: "G-shaped", room: [3600, 3300], counters: [[0, 0, 3600, 600], [0, 600, 600, 2700], [3000, 600, 600, 2700], [1800, 2700, 1200, 600]], sink: [1800, 300, 0], hob: [300, 1800, 90], fridge: [0, 2650, 600, 650],
      suits: "Those who want a U-shaped kitchen with a breakfast counter, partly closed from the living room.",
      space: "About 12 ft by 11 ft (3600 by 3300 mm), with a 4 ft (1200 mm) way in." },
    { name: "Straight", room: [3300, 1800], counters: [[0, 0, 3300, 600]], sink: [900, 300, 0], hob: [2000, 300, 0], fridge: [2650, 0, 650, 600],
      suits: "Studio flats, a pantry, or a second kitchen beside a larger one.",
      space: "One clear wall of 8 to 11 ft (2400 to 3300 mm), with 4 ft (1200 mm) in front." },
  ],

  heightsHeading: "Heights that save your back",
  heightsLead: "These are the usual starting points. The counter is then raised or lowered to suit whoever cooks most.",
  heights: [
    ["Loft", "1 ft 8 in (520 mm)", "Closed units above 7 ft (2180 mm), for things you need twice a year."],
    ["Wall units", "2 ft 4 in (720 mm)", "The lower two shelves are within easy reach, so daily plates and glasses go there."],
    ["Clear space", "2 ft (600 mm)", "Room for a mixer and a tall pressure cooker, with a light under the unit."],
    ["Counter", "2 ft 10 in (860 mm) from the floor", "Your elbow should sit a little above it when you roll a chapati."],
    ["Plinth", "4 in (100 mm)", "Set back from the front, so you can stand close without stubbing your toes."],
  ],

  storageHeading: "What the drawers are for",
  storageLead: "Storage is planned from a list of what you own. These are the parts most homes ask for.",
  storage: [
    ["Masala drawer", "Shallow, next to the hob, with every jar lying face up."],
    ["Tandem drawers", "Full extension runners, so the kadhai at the back comes out to you."],
    ["Tall pull-out", "Dal, atta and oil in a unit 12 to 18 inches (300 to 450 mm) wide, reached from both sides."],
    ["Corner carousel", "Turns the dead corner of an L or U into a place for heavy vessels."],
    ["Loft storage", "Closed units up to the ceiling for festival thalis and spare suitcases."],
    ["Plinth", "A 4 inch (100 mm) recessed base that keeps water away from the cabinet and leaves room for your toes."],
  ],
  storageImage: images.handles,

  finishesHeading: "Finishes that can take a tadka",
  finishes: [
    { image: images.kitchenMarble, title: "Stone at the counter", text: "Granite and quartz take daily cooking. Marble is softer and suits an island or a splashback." },
    { image: images.kitchenLacquer, title: "Plain fronts near the hob", text: "Flat lacquer or laminate wipes clean in one pass. Grooves and mouldings are better kept away from oil." },
  ],

  shuttersHeading: "Five shutter finishes, compared",
  shutters: [
    ["Laminate", "Matt, textured or wood-look", "The easiest. Takes knocks and daily wiping.", "Every cabinet, and homes with children"],
    ["Acrylic", "Deep, even gloss", "Easy to wipe, though fingerprints show.", "Small kitchens that need more light"],
    ["Veneer", "Real wood grain", "Moderate. Keep it dry and out of strong sun.", "Tall units, away from the sink"],
    ["Lacquer", "Smooth colour with no visible edge", "Moderate. Chips can be repaired and repainted.", "Islands and plain fronts"],
    ["Glass", "Clear, fluted or back-painted", "Easy, but wipe it often.", "Crockery units"],
  ],

  pointsHeading: "Settle these before the tiles go up",
  pointsLead: "Moving a pipe or a socket is simple while the walls are open, and costly afterwards.",
  pointsImage: images.kitchenCopper,
  points: [
    ["Water", "Inlet, drain and a point for the purifier, all inside the sink unit."],
    ["Gas", "A piped connection or a ventilated place for the cylinder, with a shut-off valve you can reach."],
    ["Air", "The shortest, straightest duct from the chimney to an outside wall."],
    ["Power", "Separate points for the oven, fridge, dishwasher and mixer, and spare sockets above the counter."],
    ["Light", "Wiring for strips under the wall units, so your own shadow does not fall on the chopping board."],
  ],

  questionsHeading: "Kitchen questions",
  questions: [
    { q: "Granite, quartz or marble for the counter?", a: "Granite handles heat and daily use well, and needs sealing from time to time. Quartz is even in colour and does not need sealing, but a hot kadhai should not be placed straight on it. Marble is the softest of the three and stains with haldi and lemon, so keep it for a splashback or an island." },
    { q: "Does an open kitchen work with Indian cooking?", a: "It can, with a strong chimney on a short duct and a hob placed against an outside wall. If you fry often, a sliding glass partition or a small utility kitchen keeps smoke and smell out of the living room." },
    { q: "Can my old kitchen be changed without breaking everything?", a: "Often, yes. If the plumbing and floor are sound, cabinets and counters can be replaced on their own. The site measurement shows what can stay." },
    { q: "How do I keep damp and pests out of the cabinets?", a: "Use boiling water proof plywood near the sink, seal every cut edge, and close the gaps where pipes enter. A raised plinth lets the floor be washed without wetting the cabinets." },
  ],
};

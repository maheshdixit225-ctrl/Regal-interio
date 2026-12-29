import { images } from "./images";

// Every room of the home, in one place. It feeds the floor plan, /home-interiors and the forms' wording.
// Add or remove a room here; `plan` is its place on the drawing (x, y, width, height on a 1200 x 800 plan)
// and `label` moves its name down from the top, clear of the furniture.
export const rooms = [
  {
    slug: "foyer", name: "Entrance foyer", short: "Foyer", image: images.entranceScreen, plan: [0, 280, 180, 240], label: 10,
    sentence: "A place to sit, shed your shoes and put down the keys, before the house begins.",
    text: "The foyer is the smallest room and does the most work. It hides the shoes, takes the umbrella and the courier parcel, and gives the living room some privacy from the front door.",
    points: [
      ["Shoe storage", "A cabinet 14 in (350 mm) deep holds two rows. Ventilated shutters keep it fresh."],
      ["A seat", "18 in (450 mm) high, with a drawer below for polish, chargers and spare keys."],
      ["A screen", "Fluted glass, cane or a metal frame blocks the view inside and still lets light through."],
      ["Light", "One warm fitting on a sensor, so nobody hunts for a switch with full hands."],
    ],
    avoid: "Shoe units deeper than the passage can spare. Keep 3 ft (900 mm) clear to walk.",
  },
  {
    slug: "living-room", name: "Living room", short: "Living room", image: images.livingRoom, plan: [180, 280, 400, 520],
    sentence: "Seating first, television second, and a clear path from the door to the balcony.",
    text: "We plan the living room from how you sit in it. Some families watch cricket together, some hardly switch the television on, and some have twenty guests every festival. The furniture plan comes before the ceiling and the wall panels.",
    points: [
      ["Seating", "Leave 16 to 18 in (400 to 450 mm) between sofa and table, and 3 ft (900 mm) for the main path."],
      ["TV wall", "The centre of the screen sits near eye level when seated, about 3 ft 6 in (1070 mm) from the floor."],
      ["Storage", "A low closed unit for the set-top box, router and wires, with a gap for air."],
      ["Light", "Lamps and wall lights for the evening, and ceiling lights only for cleaning and guests."],
    ],
    avoid: "A false ceiling chosen before the furniture. The lights then fall in the wrong places.",
  },
  {
    slug: "dining", name: "Dining", short: "Dining", image: images.homeHall, plan: [290, 0, 290, 280],
    sentence: "Enough elbow room for everyone, and crockery within reach of the table.",
    text: "The dining table is used for more than meals. It is where homework is done, vegetables are cut and visitors are given tea. It needs a surface that can take heat and haldi, and storage close by.",
    points: [
      ["Table size", "Allow 2 ft (600 mm) of edge for each person. Six people need about 6 ft by 3 ft (1800 by 900 mm)."],
      ["Chairs", "Keep 3 ft (900 mm) behind each chair, so that someone can pass while others eat."],
      ["Crockery unit", "15 in (380 mm) deep, with glass above and drawers for cutlery and table linen below."],
      ["Wash basin", "If there is one here, a small vanity below it hides the pipe and holds the towels."],
    ],
    avoid: "A hanging light fixed before the table is placed. It should fall over the centre of the table.",
  },
  {
    slug: "kitchen", name: "Kitchen", short: "Kitchen", image: images.kitchenCopper, plan: [0, 0, 290, 280], label: 130, main: true, href: "/kitchens",
    sentence: "One of our two specialities, planned around how you cook and who cooks.",
    text: "The kitchen is the hardest-working room in the house, so it gets its own page. We plan it with the dining and utility areas, so that water, gas and power are settled once.",
    points: [
      ["Layouts", "L-shaped, U-shaped, parallel, island, G-shaped and straight."],
      ["Storage", "Masala drawers, tandem drawers, tall pull-outs, corner units and lofts."],
      ["Counter", "About 2 ft 10 in (860 mm) high, then adjusted to whoever cooks most."],
      ["Finishes", "Laminate, acrylic, veneer, lacquer and glass."],
    ],
    avoid: "Tiling before the electrical points are marked for the oven, chimney and purifier.",
  },
  {
    slug: "pooja-room", name: "Pooja room", short: "Pooja", image: images.carvedTeak, plan: [0, 520, 180, 280],
    sentence: "A quiet corner or a full room, made safe for a lamp that burns every day.",
    text: "A pooja space can be a room, a niche in the living area or a cabinet with doors. What matters is that it feels set apart, is easy to clean, and is safe with fire. Tell us your family's practice, and the direction you would like to face.",
    points: [
      ["Platform", "Stone or solid surface, which shrugs off oil, kumkum and heat. Wood close to a flame needs a metal or stone tray."],
      ["Drawers", "Shallow ones for agarbatti, wicks, matches and books, and a pull-out tray for the thali."],
      ["Air", "Smoke needs a way out. Leave jaali or a gap above the doors."],
      ["Doors", "Carved wood, jaali or glass, wide enough to open fully when the family gathers."],
    ],
    avoid: "Fixing a curtain, veneer panel or low shelf directly above the diya.",
  },
  {
    slug: "bedrooms", name: "Bedrooms", short: "Bedroom", image: images.bedroom, plan: [830, 370, 370, 430],
    sentence: "A bed you can walk around, a switch you can reach, and quiet.",
    text: "A good bedroom is mostly about distances. Once the bed, the wardrobe and the walking space are right, the rest is calm colour, soft light and somewhere to put your glasses at night.",
    points: [
      ["Bed", "A king size bed is about 6 ft by 6 ft 6 in (1830 by 1980 mm). Keep 2 ft 6 in (750 mm) on each side."],
      ["Headboard", "Fabric or wood panelling protects the wall. The switches and charging points are set into it."],
      ["Bedside", "Drawers and not open shelves, with the top level with the mattress."],
      ["Light", "A reading light for each person, switched separately, and two-way switches for the main light."],
    ],
    avoid: "Wardrobe shutters that hit the bed. Below 3 ft (900 mm) of space, choose sliding doors.",
  },
  {
    slug: "wardrobes", name: "Wardrobes", short: "Wardrobe", image: images.wardrobeDoor, plan: [1000, 0, 200, 280], main: true, href: "/wardrobes",
    sentence: "Our other speciality: sliding, hinged or walk-in, planned from the inside out.",
    text: "Every bedroom needs one, and no two people fill it the same way. We count sarees, suits, shoes and suitcases first, and draw the shelves afterwards.",
    points: [
      ["Types", "Sliding, hinged and walk-in."],
      ["Inside", "Long hanging, saree shelves, jewellery trays, shoe pull-outs and lofts."],
      ["Depth", "24 in (600 mm) for hinged doors and 26 in (660 mm) for sliding."],
      ["Fronts", "Veneer, cane, fluted glass, mirror and lacquer."],
    ],
    avoid: "Leaving a gap above the wardrobe. It collects dust, and a loft would use it.",
  },
  {
    slug: "childrens-room", name: "Children's room", short: "Children", image: images.childrenBunk, plan: [580, 0, 280, 280],
    sentence: "Built for the child you have now, and easy to change in five years.",
    text: "Children grow faster than furniture wears out. We keep the fixed parts plain and lasting, and let colour come from things that are simple to replace, such as bed linen, handles and pinboards.",
    points: [
      ["Beds", "A bunk bed needs a ceiling of about 9 ft (2740 mm), so that the child on top can sit up."],
      ["Study", "A table with an adjustable chair lasts from the first notebook to board exams."],
      ["Toys", "Deep, light bins at the lowest level, where a child can reach and put things back."],
      ["Safety", "Rounded edges, soft-close hinges, tall units fixed to the wall and no loose glass."],
    ],
    avoid: "Theme furniture. A cartoon bed is loved for two years and lived with for ten.",
  },
  {
    slug: "study", name: "Study", short: "Study", image: images.studyShelves, plan: [580, 370, 250, 430], label: 270,
    sentence: "A proper table, good light, and a door or a corner you can close.",
    text: "Work from home has turned the study from a luxury into a need. It may be a room, part of the guest bedroom or a table that folds into a wardrobe. All of them need the same three things: height, light and sockets.",
    points: [
      ["Table", "2 ft 6 in (750 mm) high and at least 24 in (600 mm) deep, so the screen is an arm's length away."],
      ["Light", "A window to one side, never behind the screen or behind you."],
      ["Shelves", "11 in (280 mm) deep for books and files, and no span over 3 ft (900 mm), or they sag."],
      ["Wires", "Sockets above the table, and a covered tray below for everything that hangs."],
    ],
    avoid: "Facing the camera towards a wardrobe or a bed. Plan the wall behind you as well.",
  },
  {
    slug: "bathrooms", name: "Bathrooms and vanities", short: "Bath", image: images.bathMirror, plan: [860, 0, 140, 280],
    sentence: "Dry storage in the wettest room of the house.",
    text: "Most bathrooms have a basin and nowhere to put anything. A vanity below, a mirror cabinet above and one tall unit are usually enough to clear the ledge for good.",
    points: [
      ["Vanity", "Hung off the floor, so it can be mopped below. The counter is 32 to 34 in (810 to 860 mm) high."],
      ["Board", "Boiling water proof plywood with every edge sealed. Ordinary board swells here."],
      ["Mirror", "Light from both sides or all around. A single light above throws shadows on the face."],
      ["Counter", "Quartz, granite or solid surface. Marble marks with soap and cleaner."],
    ],
    avoid: "Placing the vanity where the shower can reach it, even with good plywood.",
  },
];

export const roomLink = (room) => room.href ?? `/home-interiors#${room.slug}`;

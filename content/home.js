import { images } from "./images";

export const hero = {
  headline: "Rooms worth the threshold.",
  slides: [
    { name: "Kitchens", image: images.kitchenSage, position: "50% 60%", text: "Planned around how you cook.", href: "/kitchens", link: "See kitchens" },
    { name: "Wardrobes", image: images.wardrobeWalkInWide, position: "60% 45%", text: "A place for every saree, shoe and suitcase.", href: "/wardrobes", link: "See wardrobes" },
    { name: "Living", image: images.livingGarden, position: "70% 70%", text: "Room for the family, and for twenty guests.", href: "/home-interiors#living-room", link: "See living rooms" },
    { name: "Bedrooms", image: images.bedroomWalnut, position: "60% 50%", text: "Calm to look at, easy to live in.", href: "/home-interiors#bedrooms", link: "See bedrooms" },
  ],
};

// The client's own slogan (31 December 2026), over the form in the banner and in the pop-up
export const slogan = "Your dream interior is just a click away";

export const kitchenGallery = {
  heading: "Kitchens for every kind of cook",
  lead: "Five looks to start from. Each is drawn again for your room.",
  items: [
    { name: "Olive and brass", image: images.kitchenOlive, position: "50% 45%", text: "Panelled doors in one soft colour, with a lit glass cabinet in the corner." },
    { name: "Charcoal, with an island", image: images.kitchenCharcoal, position: "55% 50%", text: "Dark fronts, pale stone and light behind the glass." },
    { name: "Glossy with marble", image: images.kitchenGlossy, position: "55% 50%", text: "Shining fronts, a marble top and light under the wall units." },
    { name: "Classic", image: images.kitchenCream, position: "50% 70%", text: "Panelled doors, a carved island and a stone top." },
    { name: "Two colours", image: images.kitchenTwoColours, position: "45% 50%", text: "Matt grey above, warm wood grain below." },
  ],
};

export const wardrobeGallery = {
  heading: "Wardrobes, five ways",
  lead: "Glass, gloss, hinged, open at the end or a room of its own.",
  items: [
    { name: "Smoked glass", image: images.wardrobeSmoked, position: "70% 60%", text: "Lit from inside, for clothes you like to look at.", note: "24 in (600 mm) deep" },
    { name: "With open end shelves", image: images.wardrobeEndShelves, position: "35% 50%", text: "Closed doors for most things, lit shelves for the few you want seen." },
    { name: "Hinged, to the ceiling", image: images.wardrobeFullHeight, text: "Everything in view at once, with a loft for suitcases.", note: "24 in (600 mm) deep, 3 ft (900 mm) clear in front" },
    { name: "Gloss, with a display unit", image: images.wardrobeGloss, position: "50% 30%", text: "Shining doors that throw light back into the room." },
    { name: "Walk-in", image: images.walkInIsland, position: "42% 50%", text: "A room of its own, with an island for folding and jewellery.", note: "From 6 ft by 6 ft (1800 by 1800 mm), larger with an island" },
  ],
};

export const planNote = {
  heading: "Not sure where to begin?",
  text: "Send us your floor plan on WhatsApp, or tell us which room troubles you most.",
};

export const consultationSection = {
  heading: "Tell us about your home",
  lead: "Leave your details and we will call to arrange a design consultation.",
  image: images.wardrobeGlass,
};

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

export const kitchenGallery = {
  heading: "Kitchens for every kind of cook",
  lead: "Five looks to start from. Each is drawn again for your room.",
  items: [
    { name: "Painted, with an island", image: images.kitchenSage, position: "35% 50%", text: "Panelled doors in one soft colour, and a wide top to gather around." },
    { name: "White and marble", image: images.kitchenWhite, position: "70% 50%", text: "Plain fronts without fuss, warmed by a wood floor." },
    { name: "Classic", image: images.kitchenClassic, text: "Mouldings, glass cabinets and a place for every appliance." },
    { name: "Open to the family", image: images.kitchenOpen, position: "50% 50%", text: "The island faces the room, so the cook is never alone." },
    { name: "Two colours", image: images.kitchenTeal, position: "45% 50%", text: "Pale units above, a stronger colour below." },
  ],
};

export const wardrobeGallery = {
  heading: "Wardrobes, five ways",
  lead: "Sliding, hinged, glass, walk-in or with a dresser built in.",
  items: [
    { name: "Sliding", image: images.wardrobeSliding, text: "The doors need no floor space, so the bed can stand closer.", note: "26 in (660 mm) deep" },
    { name: "Hinged, to the ceiling", image: images.wardrobeHinged, text: "Everything in view at once, with a loft for suitcases.", note: "24 in (600 mm) deep, 3 ft (900 mm) clear in front" },
    { name: "Glass", image: images.wardrobeGlass, text: "Lit from inside, for clothes you like to look at.", note: "24 in (600 mm) deep" },
    { name: "Walk-in", image: images.wardrobeWalkIn, text: "A room of its own, with an island for folding and jewellery.", note: "From 6 ft by 6 ft (1800 by 1800 mm), larger with an island" },
    { name: "With a dresser", image: images.wardrobeDresser, text: "Mirror, light and drawers between two runs of storage.", note: "About 3 ft (900 mm) for the dresser" },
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

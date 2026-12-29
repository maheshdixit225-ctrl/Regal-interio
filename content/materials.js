import { images } from "./images";

export const materialsIntro = {
  heading: "Lay the samples on the table",
  lead: "Six materials that turn up again and again, from the kitchen to the living room. Choose one to see it in use.",
};

export const materials = [
  { id: "walnut", name: "Walnut veneer", swatch: images.swatchWalnut, photo: images.kitchenCabinet,
    best: "Tall cabinets and wardrobe shutters, where one run of grain can carry across several doors.",
    care: "Wipe along the grain with a soft, barely damp cloth, then dry. Keep it out of strong direct sun." },
  { id: "lacquer", name: "Oxblood lacquer", swatch: images.swatchLacquer, photo: images.kitchenLacquer,
    best: "Plain, flat fronts such as an island, where the colour is the whole decoration.",
    care: "Use a clean microfibre cloth and mild soap. Never use a scouring pad or a powder cleaner." },
  { id: "glass", name: "Fluted glass", swatch: images.swatchGlass, photo: images.flutedGlass,
    best: "Crockery cabinets and wardrobe doors, where you want light to pass but not a clear view.",
    care: "Wipe down the flutes, not across them. Spray the cloth and not the glass, so the frame stays dry." },
  { id: "brass", name: "Brass", swatch: images.swatchBrass, photo: images.livingRoom,
    best: "Lamps, handles, edge strips and fine inlay, in any room. A little is enough.",
    care: "Unlacquered brass darkens with touch. Polish it now and then, or leave it to age." },
  { id: "marble", name: "Marble", swatch: images.swatchMarble, photo: images.kitchenMarble,
    best: "Splashbacks, islands and baking counters, away from the heaviest daily cooking.",
    care: "Seal it regularly. Wipe up haldi, lemon and tamarind at once, because they stain or etch the stone." },
  { id: "cane", name: "Cane", swatch: images.swatchCane, photo: images.caneDrawers,
    best: "Wardrobe shutters and drawer fronts that need air to move behind them.",
    care: "Dust with a soft brush. In very dry months, a light mist of water stops the weave going brittle." },
];

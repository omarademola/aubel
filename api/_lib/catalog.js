// SERVER ONLY. Decides what is for sale and at what price. The browser can only name a plan code.
// Prices in naira. Sections C and D are FREE to read (price 0, no payment).
const ICONS = { cats: "🐈", dog: "🐕", rabbit: "🐇", poultry: "🐔", "sheep-goat": "🐐", cattle: "🐄", "sheep-goat-cattle": "🐐", "poultry-broilers": "🐔", "poultry-layers": "🥚" };
const ANIMALS = [["cats", "Cats"], ["dog", "Dog"], ["rabbit", "Rabbit"], ["poultry", "Poultry"], ["sheep-goat", "Sheep / goats"], ["cattle", "Cattle"]];
const GROUPS = [
  { key: "prepurchase", letter: "A", label: "Prepurchase evaluation", price: 2000, animals: ANIMALS },
  { key: "management", letter: "B", label: "Management and nutrition", price: 2000, animals: ANIMALS },
  { key: "deworming", letter: "C", label: "Deworming protocol", price: 0, free: true,
    animals: [["cats", "Cats"], ["dog", "Dog"], ["rabbit", "Rabbit"], ["poultry", "Poultry"], ["sheep-goat-cattle", "Sheep / goats / cattle"]] },
  { key: "vaccination", letter: "D", label: "Vaccination programme", price: 0, free: true,
    animals: [["cats", "Cats"], ["dog", "Dog"], ["rabbit", "Rabbit"], ["poultry-broilers", "Poultry: broilers"], ["poultry-layers", "Poultry: layers"], ["sheep-goat", "Sheep / goats"], ["cattle", "Cattle"]] },
  { key: "welfare", letter: "E", label: "General animal welfare: do's and don'ts", price: 1000, animals: ANIMALS },
];

// Only plans with a finished, reviewed guide can be bought. Everything else shows "being prepared".
const READY = {
  "prepurchase-dog": require("./content/prepurchase-dog"),
  "management-dog": require("./content/management-dog"),
  "welfare-dog": require("./content/welfare-dog"),
  "deworming-dog": require("./content/deworming-dog"),
  "deworming-cats": require("./content/deworming-cats"),
  "deworming-rabbit": require("./content/deworming-rabbit"),
  "deworming-poultry": require("./content/deworming-poultry"),
  "deworming-sheep-goat-cattle": require("./content/deworming-sheep-goat-cattle"),
  "vaccination-dog": require("./content/vaccination-dog"),
  "vaccination-cats": require("./content/vaccination-cats"),
  "vaccination-rabbit": require("./content/vaccination-rabbit"),
  "vaccination-sheep-goat": require("./content/vaccination-sheep-goat"),
  "vaccination-cattle": require("./content/vaccination-cattle"),
  "vaccination-poultry-broilers": require("./content/vaccination-poultry-broilers"),
  "vaccination-poultry-layers": require("./content/vaccination-poultry-layers"),
};

const CATALOG = GROUPS.flatMap((g) =>
  g.animals.map(([key, animal]) => {
    const code = `${g.key}-${key}`;
    return { code, group: g.letter, groupLabel: g.label, animal, icon: ICONS[key], price: g.price, free: !!g.free, available: code in READY };
  }),
);
const plan = (code) => CATALOG.find((p) => p.code === code) || null;
const contentFor = (code) => READY[code] || null;

module.exports = { CATALOG, plan, contentFor };

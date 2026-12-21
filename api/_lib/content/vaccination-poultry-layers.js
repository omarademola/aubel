// FREE plan content: D. Vaccination programme, Poultry: layers. Plain English. Ends with a vet disclaimer. No reference links.
module.exports = {
  title: "Vaccination programme: Poultry (layers)",
  intro: "Layers are kept for many months, so they need more vaccines than broilers, including boosters before they start laying. This free guide shows a typical programme and how to give vaccines correctly. Programmes differ between farms, so plan yours with your vet and follow the vaccine leaflet.",
  sections: [
    {
      heading: "1. Read this first",
      bullets: [
        "The right programme depends on your area, the disease pressure on your farm, the pullets' source and the vaccine brand. Ask your vet to confirm it.",
        "Studies on Nigerian farms have found disease on farms that vaccinate. Storage, mixing and timing mistakes are common reasons, so the method matters as much as the date.",
        "A vaccine protects healthy birds. It does not cure a sick bird.",
        "Finish the whole programme before the birds start laying. Vaccinating birds in full lay can drop egg production.",
      ],
    },
    {
      heading: "2. A typical layer programme",
      table: {
        head: ["Bird age", "Vaccine", "How it is given"],
        rows: [
          ["Day 1 (at the hatchery)", "Marek's disease. Newcastle disease (Hitchner B1).", "Marek's: injection under the skin at the hatchery. Newcastle: spray or eye drop."],
          ["Day 7 to 14", "Newcastle disease (La Sota)", "Drinking water"],
          ["Day 14 to 15", "Gumboro (infectious bursal disease)", "Drinking water"],
          ["Day 21", "Newcastle disease (La Sota) booster", "Drinking water"],
          ["Week 4 to 5", "Fowl pox", "Wing web (a small stab in the wing skin)"],
          ["Week 6 to 8", "Newcastle disease booster (Komarov or R2B)", "Injection into the muscle"],
          ["Week 13 to 15", "Infectious bronchitis", "Drinking water or spray"],
          ["Week 15 to 18", "Egg drop syndrome (killed vaccine), where your vet advises", "Injection"],
          ["Week 16 to 18", "Newcastle disease booster (Komarov or R2B), before laying starts", "Injection into the muscle"],
        ],
      },
      paragraphs: ["Once the birds are laying, Newcastle boosters continue on the dates your vet sets for your farm."],
      vetNote: "Dates can move by a few days depending on the vaccine and the chick source. Confirm with your vet before you vaccinate.",
    },
    {
      heading: "3. How to give vaccines correctly",
      table: {
        head: ["Do", "Why"],
        rows: [
          ["Keep the vaccine cold (fridge, or a cool box with ice packs on the way). Never freeze it or leave it in the sun.", "Heat kills live vaccine, and it then gives no protection."],
          ["Check the expiry date and use the whole vial after opening, within the time on the label.", "Mixed vaccine loses strength quickly."],
          ["Use clean water without chlorine or disinfectant for drinking-water vaccines.", "Chlorine and disinfectant kill the vaccine."],
          ["Make sure every bird can drink at once. Your vet will tell you how long to withhold water first.", "Birds that do not drink are not protected."],
          ["Vaccinate healthy birds only, and all birds on the same day.", "Sick birds respond badly, and unvaccinated birds spread disease."],
          ["Write down the vaccine name, batch number, expiry date and the bird age.", "You need this if there is an outbreak."],
        ],
      },
    },
    {
      heading: "4. Call a vet the same day if you see",
      bullets: [
        "Many sudden deaths",
        "Twisted necks, paralysis or shaking",
        "Gasping, coughing or a swollen face",
        "A sudden fall in egg numbers, or soft or thin shells",
        "Greenish or bloody watery droppings",
      ],
      vetNote: "If many birds die suddenly, do not sell, move or eat the birds. Call your vet or the state veterinary office straight away.",
    },
    {
      heading: "5. Your record",
      paragraphs: ["Press Copy table, paste it into your phone notes, and fill it in for each flock."],
      table: {
        copyable: true,
        head: ["Date", "Bird age (weeks)", "Vaccine and batch", "How given", "Next due"],
        rows: [["", "", "", "", ""], ["", "", "", "", ""], ["", "", "", "", ""]],
      },
    },
  ],
  note: "The dates are drawn from vaccination schedules used in Nigeria and in other countries. Section 3 is standard practice. Your vet's advice for your farm comes first.",
  disclaimer: "This guide gives general information for layer farmers. It does not replace the advice of a veterinarian or the vaccine leaflet. Contact a veterinarian for any flock that is unwell.",
};

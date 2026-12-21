// FREE plan content: D. Vaccination programme, Poultry: broilers. Plain English. Ends with a vet disclaimer. No reference links.
module.exports = {
  title: "Vaccination programme: Poultry (broilers)",
  intro: "Broilers are meat birds that are sold young, so their vaccine programme is short. This free guide shows a typical programme and how to give vaccines correctly. Programmes differ between farms, so plan yours with your vet and follow the vaccine leaflet.",
  sections: [
    {
      heading: "1. Read this first",
      bullets: [
        "The right programme depends on your area, the disease pressure on your farm, the chicks' source and the vaccine brand. Ask your vet to confirm it.",
        "Studies on Nigerian farms have found disease on farms that vaccinate. Storage, mixing and timing mistakes are common reasons, so the method matters as much as the date.",
        "A vaccine protects healthy birds. It does not cure a sick bird.",
      ],
    },
    {
      heading: "2. The main diseases",
      table: {
        head: ["Disease", "What it does", "Vaccine used"],
        rows: [
          ["Newcastle disease", "Gasping, greenish watery droppings, twisted necks, sudden heavy losses", "Hitchner B1 at day-old, La Sota (live), and boosters"],
          ["Gumboro (infectious bursal disease)", "Weak, huddled birds with watery white droppings. It weakens the immune system.", "Gumboro vaccine in drinking water"],
        ],
      },
      vetNote: "Ask your vet about infectious bronchitis and fowl pox. Some areas also need them.",
    },
    {
      heading: "3. A typical broiler programme",
      table: {
        head: ["Bird age", "Vaccine", "How it is given"],
        rows: [
          ["Day 1 (at the hatchery)", "Newcastle disease (Hitchner B1). Marek's disease only if your hatchery uses it.", "Spray or eye drop at the hatchery"],
          ["Day 7 to 14", "Newcastle disease (La Sota)", "Drinking water"],
          ["Day 12 to 14", "Gumboro (intermediate strain)", "Drinking water"],
          ["Day 21", "Newcastle disease (La Sota) booster", "Drinking water"],
        ],
      },
      paragraphs: ["Broilers are usually sold at about 5 to 8 weeks, so the programme ends early. Ask your vet whether a second Gumboro dose is needed where Gumboro is common."],
      vetNote: "Dates can move by a few days depending on the vaccine and the chick source. Confirm with your vet before you vaccinate.",
    },
    {
      heading: "4. How to give vaccines correctly",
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
      heading: "5. Call a vet the same day if you see",
      bullets: [
        "Many sudden deaths",
        "Twisted necks, paralysis or shaking",
        "Gasping, coughing or a swollen face",
        "Greenish or bloody watery droppings",
        "Birds huddled, weak or off feed",
      ],
      vetNote: "If many birds die suddenly, do not sell, move or eat the birds. Call your vet or the state veterinary office straight away.",
    },
    {
      heading: "6. Your record",
      paragraphs: ["Press Copy table, paste it into your phone notes, and fill it in for each batch."],
      table: {
        copyable: true,
        head: ["Date", "Bird age (days)", "Vaccine and batch", "How given", "Next due"],
        rows: [["", "", "", "", ""], ["", "", "", "", ""], ["", "", "", "", ""]],
      },
    },
  ],
  note: "The dates are drawn from vaccination schedules used in Nigeria and in other countries. Section 4 is standard practice. Your vet's advice for your farm comes first.",
  disclaimer: "This guide gives general information for broiler farmers. It does not replace the advice of a veterinarian or the vaccine leaflet. Contact a veterinarian for any flock that is unwell.",
};

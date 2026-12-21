// FREE plan content: D. Vaccination programme, Cats. Plain English. Ends with a vet disclaimer. No reference links.
module.exports = {
  title: "Vaccination programme: Cats",
  intro: "This free guide shows which vaccines a cat needs, when a kitten should get them, and when adults are boosted. Your vet will confirm the plan for your cat, your area and the vaccines available to you.",
  sections: [
    {
      heading: "1. Which vaccines",
      table: {
        head: ["Vaccine", "Protects against", "Who needs it"],
        rows: [
          ["Core: panleukopenia, herpesvirus and calicivirus", "Three serious infections, usually given as one combined injection", "Every cat"],
          ["Rabies", "Rabies, which kills cats and people", "Every cat where the law requires it or where rabies is present. Ask your vet."],
          ["Feline leukaemia (FeLV)", "A virus that weakens the immune system", "Every kitten under 1 year. Adult cats only if they go outdoors, fight, or live with an infected cat."],
        ],
      },
    },
    {
      heading: "2. Kitten schedule",
      paragraphs: [
        "A kitten's first weeks are protected by antibodies from its mother. These antibodies can block a vaccine, so kittens are vaccinated more than once. The aim is to finish the core series at 16 weeks or older.",
      ],
      table: {
        head: ["Age (approximate)", "What is given"],
        rows: [
          ["6 to 8 weeks", "First core vaccine. It should not be given before 6 weeks."],
          ["Every 3 to 4 weeks", "Repeat the core vaccine until 16 to 20 weeks. The last dose is given at 16 weeks or older."],
          ["From 8 weeks", "Feline leukaemia vaccine: 2 doses, 3 to 4 weeks apart. A blood test for the virus comes first."],
          ["From 12 weeks", "Rabies vaccine, one dose, or as the label and local rules say."],
          ["6 months old", "Core booster."],
          ["12 months after the last leukaemia dose", "Leukaemia booster."],
        ],
      },
      vetNote: "Keep your kitten indoors and away from other cats until the series is finished, unless your vet says otherwise.",
    },
    {
      heading: "3. Adult cats",
      bullets: [
        "A cat with no vaccine history is usually given 2 doses 3 to 4 weeks apart. Your vet may use one dose with some vaccines.",
        "After the 6-month booster, core vaccines are repeated every 3 years.",
        "Leukaemia vaccine for outdoor or high-risk cats is repeated every year. Lower-risk cats may need it every 2 to 3 years. Your vet decides.",
        "Rabies vaccines last 1 or 3 years depending on the product. Follow the label and local rules.",
      ],
    },
    {
      heading: "4. Special cases",
      bullets: [
        "Pregnant cats: live vaccines can harm the kittens. Vaccinate before mating, and ask your vet before any injection in pregnancy.",
        "Kittens under 4 weeks old should not be vaccinated.",
        "Shelters, breeders and homes with many cats use a faster schedule: from 4 weeks old, repeated every 2 weeks until 16 to 20 weeks. If your kitten came from such a place, tell your vet.",
      ],
    },
    {
      heading: "5. Before and after the injection",
      bullets: [
        "Vaccinate only healthy cats. Tell the vet if your cat is sick, pregnant or on medicine.",
        "Keep the vaccine card. Check that the vaccine name, date and the vet's details are written down.",
        "Mild tiredness, a sore spot or a small lump for a day or two is common.",
        "Return to the vet at once if you see facial swelling, hives, repeated vomiting, trouble breathing or collapse.",
      ],
      vetNote: "Rabies is a risk to people. After any bite or scratch from a cat that is sick, unknown or not vaccinated, wash the wound with soap and water and go to a health centre immediately.",
    },
    {
      heading: "6. Your record",
      paragraphs: ["Press Copy table, paste it into your phone notes, and fill it in each time your cat is vaccinated."],
      table: {
        copyable: true,
        head: ["Date", "Vaccine", "Batch or label", "Vet or clinic", "Next due"],
        rows: [["", "", "", "", ""], ["", "", "", "", ""], ["", "", "", "", ""]],
      },
    },
  ],
  note: "Section 5 (before and after the injection) is standard practice rather than a single guideline. Vaccine availability in Nigeria can differ, so confirm products with your vet.",
  disclaimer: "This guide gives general information for cats kept as pets. It does not replace a veterinary examination or your vet's advice for your cat. Contact a veterinarian before vaccinating a cat that is unwell.",
};

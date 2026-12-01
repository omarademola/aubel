// FREE plan content: D. Vaccination programme, Dog. Plain English. Sources and a vet disclaimer at the end.
module.exports = {
  title: "Vaccination programme: Dog",
  intro: "This free guide shows which vaccines a dog needs, when a puppy should get them, and when adults are boosted. Your vet will confirm the plan for your dog, your area and the vaccines available to you.",
  sections: [
    {
      heading: "1. Which vaccines",
      table: {
        head: ["Vaccine", "Protects against", "Who needs it"],
        rows: [
          ["Core: distemper, adenovirus-2 (hepatitis), parvovirus", "Three serious infections, often given as one combined injection", "Every dog"],
          ["Rabies", "Rabies, which kills dogs and people", "Every dog where the law requires it or where rabies is present. Ask your vet."],
          ["Optional (non-core): Bordetella and parainfluenza (kennel cough), leptospirosis and others", "Specific infections", "Only dogs at risk, for example dogs that board, travel or live in a risk area. Your vet decides."],
        ],
      },
    },
    {
      heading: "2. Puppy schedule",
      paragraphs: [
        "A puppy's first weeks are protected by antibodies from its mother. These antibodies can block a vaccine, so puppies are vaccinated more than once. The aim is to finish the core series at about 14 to 16 weeks.",
      ],
      table: {
        head: ["Age (approximate)", "What is given"],
        rows: [
          ["8 to 9 weeks", "First core vaccine (distemper, adenovirus-2, parvovirus)"],
          ["Every 3 to 4 weeks", "Repeat the core vaccine until 14 to 16 weeks. The last dose is given at 14 to 16 weeks."],
          ["From 12 weeks (3 months)", "Rabies vaccine, one dose. Your vet decides the exact time and follows local rules."],
          ["12 months old", "Booster of the core vaccines. Rabies booster as the vaccine label and local rules say."],
        ],
      },
      vetNote: "Keep your puppy away from other dogs and public places until the series is finished, unless your vet says otherwise.",
    },
    {
      heading: "3. Adult dogs",
      bullets: [
        "A dog with no vaccine history is given 2 doses 3 to 4 weeks apart. One dose is thought to protect, but 2 is the usual advice.",
        "After the 12-month booster, core vaccines are not repeated more often than every 3 years.",
        "Rabies vaccines last 1 or 3 years depending on the product. Follow the label and local rules.",
        "Optional vaccines are usually repeated every year. Your vet decides if your dog needs them.",
      ],
    },
    {
      heading: "4. Shelters and high-risk places use a faster schedule",
      paragraphs: [
        "In animal shelters, the risk of infection is higher. MSD describes starting the combined core vaccine from 4 weeks of age and repeating it every 2 to 3 weeks until 18 to 20 weeks. If your puppy came from a shelter, a market or a place with many sick dogs, ask your vet about this faster schedule.",
      ],
    },
    {
      heading: "5. Before and after the injection",
      bullets: [
        "Vaccinate only healthy dogs. Tell the vet if your dog is sick, pregnant or on medicine.",
        "Keep the vaccine card. Check that the vaccine name, date and the vet's details are written down.",
        "Mild tiredness, a sore spot or a small lump for a day or two is common.",
        "Return to the vet at once if you see facial swelling, hives, repeated vomiting, trouble breathing or collapse.",
      ],
      vetNote: "Rabies is a risk to people. After any bite or scratch from a dog that is sick, unknown or not vaccinated, wash the wound with soap and water and go to a health centre immediately.",
    },
    {
      heading: "6. Your record",
      table: {
        head: ["Date", "Vaccine", "Batch or label", "Vet or clinic", "Next due"],
        rows: [["", "", "", "", ""], ["", "", "", "", ""], ["", "", "", "", ""]],
      },
    },
  ],
  sources: [
    { name: "WSAVA Vaccination Guidelines Group: canine vaccine table in a peer-reviewed review (puppy and adult timing, boosters, rabies)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7167131/table/t1" },
    { name: "AAHA Canine Vaccination Guidelines (2017), as summarised in a peer-reviewed review (core vaccines)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7348620" },
    { name: "MSD Veterinary Manual: Core Canine Vaccination and Antiparasitic Administration in Shelter Medicine (shelter schedule)", url: "https://www.msdvetmanual.com/multimedia/table/core-canine-vaccination-and-antiparasitic-administration-in-shelter-medicine" },
  ],
  note: "Section 5 (before and after the injection) is standard practice rather than a single guideline. Vaccine availability in Nigeria can differ, so confirm products with your vet.",
  disclaimer: "This guide gives general information for dogs kept as pets. It does not replace a veterinary examination or your vet's advice for your dog. Contact a veterinarian before vaccinating a dog that is unwell.",
};

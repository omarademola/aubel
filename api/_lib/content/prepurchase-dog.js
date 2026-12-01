// Plan content: A. Prepurchase evaluation, Dog. Plain English. Every guide ends with sources and a vet disclaimer.
module.exports = {
  title: "Prepurchase evaluation: Dog",
  intro: "Use this guide before you pay for a dog. It shows what to check, which papers to ask for, which signs should worry you and when to call a vet. It does not replace a full examination by a vet, which you should still book within the first week.",
  sections: [
    {
      heading: "1. Ask for these papers before you pay",
      paragraphs: ["A responsible seller should be able to show you records for the dog. Ask for:"],
      bullets: [
        "The vaccination record, with dates, vaccine names and the clinic or vet who gave them",
        "The deworming record, with dates and the product name",
        "Any vet notes or treatment records",
        "What the parents were like in health and temperament, if known",
        "The microchip number, if the dog has one",
      ],
      vetNote: "No papers at all? Treat that as a warning and ask a vet to examine the dog before you pay.",
    },
    {
      heading: "2. Check the dog yourself first",
      paragraphs: ["Look at the dog in good light while it is calm and standing. Compare what you see with this table."],
      table: {
        head: ["Part", "Looks healthy", "Worry about"],
        rows: [
          ["Eyes", "Bright and clear, no discharge", "Cloudy, red, or sticky discharge"],
          ["Nose", "Clean and moist, no discharge", "Thick or coloured discharge, noisy breathing"],
          ["Ears", "Clean, no bad smell", "Bad smell, dark wax, head shaking or scratching"],
          ["Coat and skin", "Clean coat, no bare patches", "Fleas, ticks, sores, scabs or hair loss"],
          ["Body weight", "Ribs can be felt lightly", "Ribs and spine very visible, or a swollen belly"],
          ["Gums", "Pink", "Pale, white, yellow or very red"],
          ["Belly", "Soft and not swollen", "Hard or swollen, or the dog flinches when touched"],
          ["Movement", "Walks and stands evenly", "Limping, reluctance to stand, wobbling"],
          ["Behaviour", "Alert and responds to you", "Very dull, weak or unresponsive"],
        ],
      },
      vetNote: "These checks cannot find everything. A vet examination is still needed.",
    },
    {
      heading: "3. Vaccines: what the first months should look like",
      paragraphs: [
        "Core vaccines protect against canine distemper, canine adenovirus-2 (hepatitis) and parvovirus. Vaccination should start no earlier than about 6 weeks of age. Because the mother's antibodies can block the vaccine, the core vaccines are repeated every 3 to 4 weeks until about 16 weeks. Rabies is a separate vaccine, and the age it can start depends on local rules.",
      ],
      table: {
        head: ["Age (approximate)", "What is usually given"],
        rows: [
          ["6 to 9 weeks", "First dose of core vaccines (distemper, adenovirus, parvovirus), often given as one combined shot"],
          ["Every 3 to 4 weeks", "Repeat core vaccines until about 14 to 16 weeks"],
          ["12 to 16 weeks", "Rabies vaccine, if required where you live. Your vet decides the exact time."],
          ["About 1 year", "Booster, then your vet sets the adult schedule"],
        ],
      },
      vetNote: "Ask the seller what was given and when. If the records are missing or undated, plan to restart the series with your vet.",
    },
    {
      heading: "4. Worming and parasite control",
      paragraphs: [
        "Puppies are often infected with roundworms and hookworms, so worming starts early. MSD's guidance for puppies is to deworm at intake, repeat in 2 weeks, keep deworming every 2 weeks until 16 weeks, then monthly until 6 months, then every 3 months. Fleas and ticks are treated as the product directs, usually monthly, and heartworm prevention is also monthly where mosquitoes carry the disease. Your vet chooses the products and doses.",
      ],
      table: {
        head: ["Treatment", "Start from", "How often"],
        rows: [
          ["Roundworm and hookworm dewormer", "2 weeks old", "Every 2 weeks to 16 weeks, then monthly to 6 months, then every 3 months"],
          ["Flea and tick treatment", "6 to 8 weeks old", "Monthly, or as the product says"],
          ["Heartworm prevention", "8 weeks old", "Monthly, or as the product says"],
        ],
      },
      vetNote: "Never give a human or livestock dewormer to a dog without a vet's advice. Doses depend on the dog's weight.",
    },
    {
      heading: "5. Red flags: walk away, or see a vet the same day",
      paragraphs: ["If you see any of these, do not complete the purchase until a vet has checked the dog. If the dog is already yours, take it to a vet the same day."],
      bullets: [
        "Bloody diarrhoea, or repeated vomiting",
        "Coughing, noisy breathing or nasal discharge",
        "Weakness, collapse, fits or trouble standing",
        "A swollen, hard belly",
        "Refusing food or water, or very thin",
        "Pale or yellow gums",
        "Spreading skin disease, heavy scabs or large sores",
        "The seller refuses a vet check",
      ],
      vetNote: "Dogs with these signs can get worse within hours. Call a vet now.",
    },
    {
      heading: "6. Questions to ask the seller",
      bullets: [
        "How old is the dog, and where was it born?",
        "Has it had any illness, operation or treatment?",
        "Is it eating well, with normal droppings and no diarrhoea?",
        "Which vaccines and dewormers were given, and when?",
        "Can my own vet examine the dog before I pay?",
        "Can you give me the vaccine and worming records in writing?",
      ],
    },
    {
      heading: "7. After you buy",
      paragraphs: [
        "Book a full vet examination within the first week, keep every record, and follow the vaccine and worming dates your vet gives you. Ask your vet when the dog can mix safely with other dogs, because the series must be finished first.",
      ],
    },
  ],
  sources: [
    { name: "MSD Veterinary Manual: Core Canine Vaccination and Antiparasitic Administration in Shelter Medicine (puppy deworming, flea, tick and heartworm timing)", url: "https://www.msdvetmanual.com/multimedia/table/core-canine-vaccination-and-antiparasitic-administration-in-shelter-medicine" },
    { name: "AAHA Canine Vaccination Guidelines (2017), as summarised in a peer-reviewed review (core vaccines and their timing)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7348620" },
    { name: "Canine vaccine timing table from the Vaccination Guidelines Group, in a peer-reviewed review", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7167131/table/t1" },
  ],
  note: "Section 2 (the examination checklist) is standard veterinary practice rather than a single published guideline.",
  disclaimer: "This guide gives general information for dogs kept as pets. It cannot diagnose any dog. Contact a veterinarian before you buy, and urgently if the dog shows any red flag in section 5.",
};

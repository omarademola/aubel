// FREE plan content: C. Deworming protocol, Dog. Plain English. Sources and a vet disclaimer at the end.
module.exports = {
  title: "Deworming protocol: Dog",
  intro: "This free guide shows when to treat a puppy or dog for worms, fleas and ticks, and how to keep your family safe. It gives timing only. Your vet chooses the product and the dose, because doses depend on your dog's weight.",
  sections: [
    {
      heading: "1. Why dogs are treated",
      paragraphs: [
        "Most puppies carry worms, so treatment starts early and is repeated. Roundworms and hookworms live in the gut and can make a puppy thin, weak and pot-bellied. They can also pass to people, so hygiene matters (see section 4). Fleas and ticks cause itching and skin sores, and ticks can carry disease.",
      ],
    },
    {
      heading: "2. The schedule",
      paragraphs: ["Start with the first row and keep to the dates. Write each date down."],
      table: {
        head: ["Treatment", "Start from", "How often"],
        rows: [
          ["Roundworm and hookworm", "2 weeks old", "First treatment, repeat 2 weeks later. Puppies then every 2 weeks until 16 weeks old, then once a month until 6 months, then every 3 months."],
          ["Fleas and ticks", "6 to 8 weeks old", "Once a month, or as the product label says. For younger puppies, pick ticks off by hand instead."],
          ["Heartworm prevention", "8 weeks old", "Once a month, or as the product label says. Some injections last 6 or 12 months. Ask your vet if heartworm occurs where you live."],
          ["Coccidia (a gut parasite)", "Puppies up to 12 weeks old", "Treated by a vet. Any puppy with diarrhoea should be seen by a vet."],
        ],
      },
      vetNote: "Pregnant and nursing dogs are dewormed every 2 weeks on the same schedule. Ask your vet which products are safe for them.",
    },
    {
      heading: "3. Keep these rules",
      bullets: [
        "Weigh your dog before every treatment. The dose is by weight.",
        "Use the same product the vet advised, and note its name on your record.",
        "Never give a human or livestock dewormer to a dog without a vet's advice.",
        "Never repeat a dose early because you think it did not work. Call your vet.",
        "Treat all dogs in the home on the same day.",
        "Routine tests for other parasites are not needed in a healthy dog. Test a dog that is unwell.",
      ],
    },
    {
      heading: "4. Keep your family safe",
      paragraphs: ["Roundworms and hookworms from dogs can infect people, especially children."],
      bullets: [
        "Pick up and bury or bin faeces every day.",
        "Wash hands with soap after touching the dog, soil or faeces, and before eating.",
        "Do not let small children eat soil or play where dogs pass faeces.",
        "Keep the sleeping area and yard clean and dry.",
      ],
    },
    {
      heading: "5. Call a vet the same day if you see",
      bullets: [
        "Diarrhoea with blood, or repeated vomiting",
        "A swollen belly, weakness or pale gums",
        "Worms in vomit or faeces",
        "A puppy that stops eating or is not growing",
        "Weakness, collapse or trouble breathing after a treatment",
      ],
      vetNote: "Puppies can become dehydrated and weak within hours. Do not wait.",
    },
    {
      heading: "6. Your record",
      paragraphs: ["Copy this table into your phone notes and fill it in each time."],
      table: {
        head: ["Date", "Dog's weight", "Product used", "Next due"],
        rows: [["", "", "", ""], ["", "", "", ""], ["", "", "", ""]],
      },
    },
  ],
  sources: [
    { name: "MSD Veterinary Manual: Core Canine Vaccination and Antiparasitic Administration in Shelter Medicine (puppy deworming, flea, tick and heartworm timing)", url: "https://www.msdvetmanual.com/multimedia/table/core-canine-vaccination-and-antiparasitic-administration-in-shelter-medicine" },
  ],
  note: "The timing above comes from shelter medicine, where infection risk is high. For a single pet at home, your vet may adjust it. The family-safety and record-keeping advice is standard practice.",
  disclaimer: "This guide gives general information for dogs kept as pets. It does not replace a veterinary examination. Contact a veterinarian for any dog that is unwell.",
};

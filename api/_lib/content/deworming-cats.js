// FREE plan content: C. Deworming protocol, Cats. Plain English. Ends with a vet disclaimer. No reference links.
module.exports = {
  title: "Deworming protocol: Cats",
  intro: "This free guide shows when to treat a kitten or cat for worms, fleas and ticks, and how to keep your family safe. It gives timing only. Your vet chooses the product and the dose, because doses depend on your cat's weight.",
  sections: [
    {
      heading: "1. Why cats are treated",
      paragraphs: [
        "Most kittens carry worms, so treatment starts early and is repeated. Roundworms and hookworms live in the gut and can make a kitten thin, weak and pot-bellied. They can also pass to people, so hygiene matters (see section 4). Fleas cause itching and skin sores, and ticks can carry disease.",
      ],
    },
    {
      heading: "2. The schedule",
      paragraphs: ["Start with the first row and keep to the dates. Write each date down."],
      table: {
        head: ["Treatment", "Start from", "How often"],
        rows: [
          ["Roundworm and hookworm", "2 weeks old", "First treatment, repeat 2 weeks later. Kittens then every 2 weeks until 16 weeks old, then once a month until 6 months, then every 3 months."],
          ["Fleas and ticks", "6 to 8 weeks old", "Once a month, or as the product label says. For younger kittens, remove fleas and ticks by hand."],
          ["Heartworm prevention", "As early as the label allows, and by 8 weeks at the latest", "Once a month. Ask your vet if heartworm occurs where you live."],
          ["Coccidia (a gut parasite)", "Kittens up to 12 weeks old", "Treated by a vet. Any kitten with diarrhoea should be seen by a vet."],
        ],
      },
      vetNote: "Pregnant and nursing cats are dewormed every 2 weeks on the same schedule. Ask your vet which products are safe for them.",
    },
    {
      heading: "3. Keep these rules",
      bullets: [
        "Weigh your cat before every treatment. The dose is by weight.",
        "Use the product your vet advised and note its name on your record.",
        "Never use a dog flea or tick product on a cat. Some are poisonous to cats.",
        "Never give a human or livestock dewormer to a cat without a vet's advice.",
        "Never repeat a dose early because you think it did not work. Call your vet.",
        "Treat all cats and dogs in the home on the same day.",
        "Routine tests for other parasites are not needed in a healthy cat. Test a cat that is unwell.",
      ],
    },
    {
      heading: "4. Keep your family safe",
      paragraphs: ["Roundworms and hookworms from cats can infect people, especially children."],
      bullets: [
        "Scoop the litter tray every day and wash it often.",
        "Wash hands with soap after touching the cat, litter, soil or faeces, and before eating.",
        "Do not let small children eat soil or play where cats pass faeces.",
        "Keep sandpits and play areas covered when not in use.",
      ],
    },
    {
      heading: "5. Call a vet the same day if you see",
      bullets: [
        "Diarrhoea with blood, or repeated vomiting",
        "A swollen belly, weakness or pale gums",
        "Worms in vomit or faeces",
        "A kitten that stops eating or is not growing",
        "Weakness, collapse or trouble breathing after a treatment",
      ],
      vetNote: "Kittens can become dehydrated and weak within hours. Do not wait.",
    },
    {
      heading: "6. Your record",
      paragraphs: ["Press Copy table, paste it into your phone notes, and fill it in each time your cat is treated."],
      table: {
        copyable: true,
        head: ["Date", "Cat's weight", "Product used", "Next due"],
        rows: [["", "", "", ""], ["", "", "", ""], ["", "", "", ""]],
      },
    },
  ],
  note: "The timing above comes from shelter medicine, where infection risk is high. For a single pet at home, your vet may adjust it. The family-safety and record-keeping advice is standard practice.",
  disclaimer: "This guide gives general information for cats kept as pets. It does not replace a veterinary examination. Contact a veterinarian for any cat that is unwell.",
};

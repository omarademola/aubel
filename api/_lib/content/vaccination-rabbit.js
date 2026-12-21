// FREE plan content: D. Vaccination programme, Rabbit. Plain English. Ends with a vet disclaimer. No reference links.
module.exports = {
  title: "Vaccination programme: Rabbit",
  intro: "There is no routine vaccination programme for rabbits that we can confirm for Nigeria. This free guide explains what that means, what to do to protect your rabbits instead, and when to call a vet.",
  sections: [
    {
      heading: "1. The short answer",
      paragraphs: [
        "Dog, cat and livestock vaccines do not protect rabbits, and you should not use them on a rabbit. Some countries have vaccines made for rabbits, for example against myxomatosis. We cannot confirm that an approved rabbit vaccine is sold in Nigeria. Ask your vet whether one is available where you live.",
      ],
    },
    {
      heading: "2. Diseases to know about",
      table: {
        head: ["Disease", "What you may see", "How it spreads"],
        rows: [
          ["Myxomatosis", "Swelling of the eyelids, face, nose and genitals. Often fatal.", "Spread by biting insects such as fleas, lice and mosquitoes"],
          ["Rabbit haemorrhagic disease", "Sudden death, sometimes with bleeding from the nose", "Contact with infected rabbits, their droppings, and contaminated feed, hay and clothing"],
          ["Pasteurellosis (snuffles)", "Sneezing, nasal discharge, wet front paws", "Contact between rabbits"],
          ["Coccidiosis", "Diarrhoea and poor growth in young rabbits", "Droppings in feed and water"],
        ],
      },
      vetNote: "Sudden deaths in a hutch need a vet the same day. Do not eat or sell the dead rabbits.",
    },
    {
      heading: "3. How to protect your rabbits without a vaccine",
      bullets: [
        "Control insects: keep hutches screened, treat fleas on every cat and dog at home with products your vet advises, and keep wild rabbits away.",
        "Buy rabbits from a clean, healthy source, and keep new rabbits apart for 2 to 4 weeks first.",
        "Keep each hutch dry and clean. Remove droppings and wet bedding every day.",
        "Do not share feeders, drinkers or equipment between hutches without washing them.",
        "Wash your hands and change your shoes or clothes after handling sick rabbits, and care for sick rabbits last.",
        "Separate any rabbit with swelling, discharge or diarrhoea right away.",
        "Keep dogs and cats away from rabbit feed, hay and bedding.",
      ],
    },
    {
      heading: "4. Call a vet the same day if you see",
      bullets: [
        "Sudden deaths",
        "Swelling around the eyes, nose or genitals",
        "A rabbit that stops eating (this is an emergency in rabbits)",
        "Diarrhoea, or droppings that become small, dry or stop",
        "Sneezing with a thick nasal discharge",
        "Head tilt or loss of balance",
      ],
      vetNote: "A rabbit that has not eaten for about 12 hours needs a vet the same day.",
    },
    {
      heading: "5. Your health record",
      paragraphs: ["Press Copy table, paste it into your phone notes, and fill it in whenever a rabbit is sick or a new rabbit arrives."],
      table: {
        copyable: true,
        head: ["Date", "Rabbit", "Event", "Action taken"],
        rows: [["", "", "", ""], ["", "", "", ""], ["", "", "", ""]],
      },
    },
  ],
  note: "Rabbit vaccine availability differs between countries, and we could not confirm an approved vaccine for Nigeria. Biosecurity advice, including quarantine, is standard practice.",
  disclaimer: "This guide gives general information for rabbits kept as pets or for meat. It does not replace a veterinary examination. Contact a veterinarian for any rabbit that is unwell.",
};

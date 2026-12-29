// FREE plan content: D. Vaccination programme, Sheep / goats. Plain English. Ends with a vet disclaimer. No reference links.
module.exports = {
  title: "Vaccination programme: Sheep and goats",
  intro: "Peste des petits ruminants (PPR) is the main killer of sheep and goats in Nigeria, and a vaccine made in Nigeria prevents it. This free guide shows the vaccines used, when to give them, and how to handle them. Your vet will confirm the plan for your flock and your area.",
  sections: [
    {
      heading: "1. PPR first",
      paragraphs: [
        "PPR (also called goat plague or kataru) causes fever, mouth sores, discharge from the eyes and nose, diarrhoea and pneumonia. It spreads fast, and up to 9 in 10 sick animals can die. Goats are often hit hardest.",
        "The National Veterinary Research Institute (NVRI) at Vom makes a PPR vaccine for Nigeria. Vaccinate all sheep and goats from 3 months old, then every 12 months.",
      ],
    },
    {
      heading: "2. The vaccines",
      table: {
        head: ["Disease", "What it does", "Vaccine and when"],
        rows: [
          ["PPR", "Fever, mouth sores, eye and nose discharge, diarrhoea, pneumonia", "NVRI live vaccine. From 3 months old, then every 12 months."],
          ["Sheep and goat pox", "Fever and skin lumps and scabs", "NVRI live vaccine. Follow the leaflet and your vet's advice on timing."],
          ["Clostridial diseases (blackleg, infectious necrotic hepatitis)", "Sudden death, often in well-fed animals", "NVRI killed vaccines for cattle, sheep and goats. Ask your vet about timing, and whether the product you can get also covers overeating disease (enterotoxaemia)."],
          ["Haemorrhagic septicaemia", "Fever, swollen throat, breathing difficulty, sudden death", "NVRI killed vaccine. Ask your vet about timing."],
          ["Anthrax", "Sudden death, bleeding from nose, mouth or anus", "Spore vaccine, given in outbreak areas and during government campaigns. Your vet or state office will give the dates."],
        ],
      },
      vetNote: "Never open or cut up an animal that died suddenly, especially one bleeding from the nose, mouth or anus. It may be anthrax, which infects people. Keep people and animals away and call a vet.",
    },
    {
      heading: "3. Young animals and pregnant animals",
      bullets: [
        "Lambs and kids: vaccinate against PPR from about 3 months. Antibodies from the mother's milk can block the vaccine in younger animals, and then the young animal is unprotected for a short time. Ask your vet whether a second dose is needed in your area.",
        "Pregnant ewes and does: a Nigerian trial of the NVRI PPR vaccine found no abortions in vaccinated pregnant ewes. Check the leaflet and ask your vet before you vaccinate.",
        "Do not vaccinate animals that are sick or very thin. Treat and feed them first, as your vet advises.",
      ],
    },
    {
      heading: "4. Handle the vaccine correctly",
      table: {
        head: ["Do", "Why"],
        rows: [
          ["Buy vaccine only from NVRI, your state veterinary office or a licensed supplier.", "Fake or old vaccine gives no protection."],
          ["Keep the vaccine cold, between 2 and 8 degrees Celsius. Use a cool box with ice packs on the way home. Never freeze it or leave it in the sun.", "Heat kills live vaccine."],
          ["Mix it only when you are ready, and use it within the time on the leaflet.", "Mixed vaccine loses strength quickly."],
          ["Vaccinate all animals in one session, and use a clean needle for each animal or group, as your vet shows you.", "Needles pass disease between animals."],
          ["Write down the vaccine name, batch number, expiry date and the animals vaccinated.", "You need this in an outbreak."],
        ],
      },
      paragraphs: ["Vaccine vials hold many doses. Plan to vaccinate enough animals on the day you open one. Your state veterinary office may run group vaccination days for small flocks."],
    },
    {
      heading: "5. Stop disease coming in",
      bullets: [
        "Keep new animals apart for 2 to 4 weeks, and watch for fever, discharge or diarrhoea.",
        "Do not mix your animals with animals from other herds at markets, water points or grazing areas when you can avoid it.",
        "Isolate any sick animal at once.",
        "Report sudden deaths or many sick animals to your vet or the state veterinary office.",
      ],
    },
    {
      heading: "6. Call a vet the same day if you see",
      bullets: [
        "Fever with mouth sores or discharge from the eyes and nose",
        "Diarrhoea and weakness in many animals",
        "Coughing and trouble breathing",
        "Skin lumps or scabs",
        "Sudden deaths",
      ],
      vetNote: "PPR can spread through a whole flock in days. Isolate sick animals and call a vet straight away.",
    },
    {
      heading: "7. Your record",
      paragraphs: ["Press Copy table, paste it into your phone notes, and fill it in at every vaccination."],
      table: {
        copyable: true,
        head: ["Date", "Animals", "Vaccine", "Batch and expiry", "Next due"],
        rows: [["", "", "", "", ""], ["", "", "", "", ""], ["", "", "", "", ""]],
      },
    },
  ],
  note: "The PPR timing and the list of NVRI vaccines follow Nigerian published sources. Handling advice is standard practice. For vaccines other than PPR, follow the leaflet and your vet, because timing differs between products. Vaccine availability can change.",
  disclaimer: "This guide gives general information for sheep and goat keepers. It does not replace the advice of a veterinarian or the vaccine leaflet. Contact a veterinarian for any animal that is unwell.",
};

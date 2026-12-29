// FREE plan content: D. Vaccination programme, Cattle. Plain English. Ends with a vet disclaimer. No reference links.
module.exports = {
  title: "Vaccination programme: Cattle",
  intro: "Nigeria runs a yearly government vaccination campaign against the lung disease CBPP, and local vaccines exist for several other cattle diseases. This free guide shows the vaccines used, when to give them, and how to handle them. Your vet will confirm the plan for your herd and your area.",
  sections: [
    {
      heading: "1. CBPP first",
      paragraphs: [
        "Contagious bovine pleuropneumonia (CBPP) is a lung disease of cattle. Cattle cough, have a fever and breathe with difficulty, and many die. The NVRI at Vom makes the CBPP vaccine for Nigeria (strain T1/44). Government campaigns vaccinate cattle against CBPP every year in all states, so ask your state veterinary office when they come to you.",
      ],
    },
    {
      heading: "2. The vaccines",
      table: {
        head: ["Disease", "What it does", "Vaccine and when"],
        rows: [
          ["CBPP", "Cough, fever, hard breathing, deaths", "NVRI live vaccine. Once a year. Join the yearly government campaign."],
          ["Anthrax", "Sudden death, bleeding from nose, mouth or anus", "Spore vaccine, given in outbreak areas and during government campaigns. Your vet or state office will give the dates."],
          ["Blackleg and other clostridial diseases", "Sudden death, swollen muscles", "NVRI killed vaccines for cattle, sheep and goats. Follow the leaflet and your vet's advice on timing."],
          ["Lumpy skin disease", "Fever and hard lumps in the skin", "NVRI live vaccine. Follow the leaflet and your vet's advice on timing."],
          ["Haemorrhagic septicaemia", "Fever, swollen throat, breathing difficulty, sudden death", "NVRI killed vaccine. Ask your vet about timing."],
          ["Foot-and-mouth disease", "Blisters in the mouth and on the feet, drooling, lameness", "Vaccines are limited. Ask your vet what is available. Report suspected cases at once."],
        ],
      },
      vetNote: "Never open or cut up an animal that died suddenly, especially one bleeding from the nose, mouth or anus. It may be anthrax, which infects people. Keep people and animals away and call a vet.",
    },
    {
      heading: "3. Calves and pregnant cows",
      bullets: [
        "Calves get antibodies from their mother's first milk (colostrum). These protect them early, but they can also block some vaccines. Ask your vet when to start your calves.",
        "Ask your vet before vaccinating pregnant cows, because some products are not for use in pregnancy.",
        "Do not vaccinate animals that are sick or very thin. Treat and feed them first, as your vet advises.",
      ],
    },
    {
      heading: "4. Handle the vaccine correctly",
      table: {
        head: ["Do", "Why"],
        rows: [
          ["Buy vaccine only from NVRI, your state veterinary office or a licensed supplier.", "Fake or old vaccine gives no protection."],
          ["Keep the vaccine cold, in a cool box with ice packs on the way home. Never freeze it or leave it in the sun.", "Heat kills live vaccine."],
          ["Mix it only when you are ready, and use it within the time on the leaflet.", "Mixed vaccine loses strength quickly."],
          ["Vaccinate the whole herd in one session, and use a clean needle for each animal or group, as your vet shows you.", "Needles pass disease between animals."],
          ["Write down the vaccine name, batch number, expiry date and the animals vaccinated.", "You need this in an outbreak."],
          ["Check the leaflet for how long to wait before you use milk or meat.", "Some products have a waiting time."],
        ],
      },
    },
    {
      heading: "5. Stop disease coming in",
      bullets: [
        "Keep new animals apart for 2 to 4 weeks, and watch for cough, fever, lumps or blisters.",
        "Avoid mixing your herd with other herds at markets, water points or grazing areas when you can.",
        "Isolate any sick animal at once.",
        "Report sudden deaths or many sick animals to your vet or the state veterinary office.",
      ],
    },
    {
      heading: "6. Call a vet the same day if you see",
      bullets: [
        "Coughing, fever and fast or hard breathing",
        "Hard lumps in the skin",
        "Blisters on the mouth, tongue or feet, drooling or lameness",
        "A sick animal with a swollen throat",
        "Sudden deaths",
      ],
      vetNote: "Several of these diseases spread through a herd in days. Isolate sick animals and call a vet straight away.",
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
  note: "The CBPP campaign and the list of NVRI vaccines follow Nigerian published sources. Handling advice is standard practice. For vaccines other than CBPP, follow the leaflet and your vet, because timing differs between products. Vaccine availability can change.",
  disclaimer: "This guide gives general information for cattle keepers. It does not replace the advice of a veterinarian or the vaccine leaflet. Contact a veterinarian for any animal that is unwell.",
};

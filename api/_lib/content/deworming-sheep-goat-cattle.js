// FREE plan content: C. Deworming protocol, Sheep / goats / cattle. Plain English. Ends with a vet disclaimer. No reference links.
module.exports = {
  title: "Deworming protocol: Sheep, goats and cattle",
  intro: "Worms and liver fluke cost farmers weight, milk and animals every year. This free guide shows how to find the animals that need treatment, when treatment is usually timed, and how to dose safely so that dewormers keep working. Your vet chooses the product and the dose.",
  sections: [
    {
      heading: "1. The main problems",
      table: {
        head: ["Animal", "Main worm problems", "What you may see"],
        rows: [
          ["Sheep and goats", "Barber's pole worm (Haemonchus) and other stomach and gut worms", "Weakness, weight loss, pale eyelids and gums, swelling under the jaw (bottle jaw), diarrhoea, rough coat"],
          ["Cattle", "Liver fluke, gut roundworms, Strongyloides and tapeworms", "Weight loss, poor milk, pale gums, swelling under the jaw, diarrhoea"],
          ["Calves", "Gut worms, including the large roundworm of calves (Toxocara vitulorum)", "Pot belly, poor growth, diarrhoea, a calf that stops thriving"],
        ],
      },
      paragraphs: [
        "Studies in Nigeria found liver fluke (Fasciola gigantica) in a large share of cattle in some areas, and gut worms in many cattle all year round. Many farmers do not know about planned deworming.",
      ],
    },
    {
      heading: "2. Treat the animals that need it",
      paragraphs: [
        "Dewormers stop working when every animal is treated every time, because the worms that survive pass on their resistance. Today's advice for sheep and goats is targeted treatment: treat the animals that show signs, and leave healthy ones untreated.",
        "Check each animal's eyelid colour. Pull the lower eyelid down and compare it with a colour chart (your vet can give you the FAMACHA chart). Pink to red is healthy. Pale pink or white means anaemia from worms.",
      ],
      table: {
        head: ["Check", "Healthy", "Treat or call your vet"],
        rows: [
          ["Eyelid and gum colour", "Pink to red", "Pale pink or white"],
          ["Under the jaw", "Flat", "Soft swelling (bottle jaw)"],
          ["Body condition", "Good flesh, smooth coat", "Thin, weak, rough coat"],
          ["Dung and tail", "Firm, clean", "Watery or dirty tail"],
          ["Nose", "Dry or clear", "Thick discharge"],
        ],
      },
      vetNote: "Eye colour alone can miss sick animals. Always look at body condition and dung as well, and ask your vet for a dung test.",
    },
    {
      heading: "3. When treatment is usually timed",
      paragraphs: [
        "Nigerian studies on cattle found liver fluke more common in the wet season than the dry season, and they advise regular deworming before and after the rains. Ask your vet to set the dates for your area.",
      ],
      table: {
        head: ["Time of year", "What to do"],
        rows: [
          ["Before the rains begin", "Ask your vet about treating cattle for liver fluke and roundworms. Check body condition of all animals."],
          ["During the rains", "Check sheep and goats every 2 to 4 weeks for pale eyes, bottle jaw and diarrhoea. Treat animals that show signs."],
          ["After the rains end", "Ask your vet about a second treatment for cattle against liver fluke and worms."],
          ["Dry season", "Watch body condition. Thin animals need feed and a check for worms."],
          ["Young stock", "Ask your vet to start calves, lambs and kids early, because they are hit hardest."],
        ],
      },
    },
    {
      heading: "4. Dose and use dewormers safely",
      bullets: [
        "Weigh the animal, or use a weigh band. The dose is by weight, and guessing too low trains worms to resist the product.",
        "Dose each animal for its own weight, or group animals of the same size.",
        "Use only the product your vet gave you, at the dose and for the animal on the label.",
        "Never mix products or repeat a dose early.",
        "Follow the waiting time on the label before you sell or use milk or meat.",
        "Keep new animals apart for 2 to 4 weeks, and treat them if they show signs, before joining the herd.",
      ],
      vetNote: "Ask your vet to count worm eggs in the dung before treatment and again 10 to 14 days later. This shows whether the dewormer still works on your farm.",
    },
    {
      heading: "5. Management that cuts worms",
      bullets: [
        "Do not overstock the pasture, and rest it between grazing when you can.",
        "Keep animals away from wet, swampy ground where the snails that carry liver fluke live.",
        "Give clean water in troughs. Do not let animals drink from stagnant ponds.",
        "Feed well. Animals in good condition cope with worms better.",
        "Keep sleeping areas dry and remove dung regularly.",
      ],
    },
    {
      heading: "6. Keep your family safe",
      paragraphs: ["Some parasites of cattle and sheep can infect people, including liver fluke and a gut worm called Oesophagostomum."],
      bullets: [
        "Wash hands with soap after handling animals, dung or soil, and before eating.",
        "Do not eat raw or undercooked liver or other offal.",
        "Wear gloves or wash well after drenching animals.",
      ],
    },
    {
      heading: "7. Call a vet if you see",
      bullets: [
        "Pale eyes with weakness or collapse",
        "A swollen jaw, or a swollen belly in young animals",
        "Severe or bloody diarrhoea",
        "Sudden deaths in young animals",
        "Animals that lose weight even though they eat well",
      ],
      vetNote: "Heavy worm infection can kill sheep, goats and calves within days. Do not wait.",
    },
    {
      heading: "8. Your record",
      paragraphs: ["Press Copy table, paste it into your phone notes, and fill it in each time you treat animals."],
      table: {
        copyable: true,
        head: ["Date", "Animal or group", "Weight", "Product and dose", "Milk and meat waiting time ends"],
        rows: [["", "", "", "", ""], ["", "", "", "", ""], ["", "", "", "", ""]],
      },
    },
  ],
  note: "Targeted treatment, eyelid checks, dosing and dung-count advice follow veterinary extension guidance on small ruminants. The wet-season timing for cattle follows Nigerian studies of liver fluke and roundworms. The family-safety and record-keeping advice is standard practice.",
  disclaimer: "This guide gives general information for sheep, goat and cattle keepers. It does not replace the advice of a veterinarian or the product label. Contact a veterinarian for any animal that is unwell.",
};

// Edit this file only. Each item is [name, price, description].
// Leave price "" to hide it. Prices: Uber Eats (Cod: DoorDash), December 2026.
const items = (s) => s.split(",").map((n) => [n.trim(), ""]);
const MENU = {
  "Packs & Meals": [
    ["Meal for One", "$17.50", "One piece of cod and chips"],
    [
      "Fisherman Pack A",
      "$21.00",
      "For one: seafood stick, 3 calamari rings, 2 seafood bites, prawn cutlet, whiting and small chips",
    ],
    ["Twin Pack", "$38.00", "2 fish, 2 potato scallops, chips and a 1.25L drink"],
    [
      "Fisherman Pack B",
      "$41.00",
      "For two: 2 seafood sticks, 6 calamari rings, 4 seafood bites, 2 prawn cutlets, 3 whiting and medium chips",
    ],
    ["Mega Meal Deal", "$68.50", "5 fish and large chips"],
    ["Family Pack", "$69.50"],
  ],
  Fish: [["Cod", "$13.90"], ...items("Barramundi,Whiting,Hake,Sea Perch")],
  Burgers: [
    ["Hamburger", "$13.50"],
    ["Hamburger Works", "$24.30"],
    ...items(
      "Steak Burger,Chicken Burger,Fish Burger,Bacon Burger,Bacon & Egg Burger,Cheese Burger,Steak Sandwich",
    ),
  ],
  Seafood: [
    ["Calamari Rings (6)", "$10.70"],
    ...items("Seafood Stick,Prawn Cutlet,Fish Cake,Sea Scallops,Garlic Prawns,Mussels"),
  ],
  "Hot food": items(
    "Potato Scallop,Pineapple Ring,Onion Rings,Chiko Roll,Spring Roll,Crumbed Sausage,Pluto Pup,Dagwood Dog,Battered Sav,Potato Gems,Potato Wedges,Dim Sim,Chicken Nuggets",
  ),
  "Chips & Gravy": [
    ["Minimum Serve Chips", "$8.00"],
    ["Small Chips, Cheese & Gravy", "$15.00"],
    ["Large Chips, Cheese & Gravy", "$22.50"],
    ["Small Loaded Fries", "$17.60", "Cheese, bacon, sour cream and spring onion"],
    [
      "Large Loaded Fries",
      "$34.00",
      "Cheese, bacon, sour cream, spring onion and your choice of sauce",
    ],
    ["Small Gravy", "$5.50"],
    ["Regular Gravy", "$7.50"],
  ],
};
// Minutes after midnight. 0 = Sunday, Monday closed.
const WEEK = [
  [
    [660, 870],
    [960, 1140],
  ],
  [],
  ...Array(5).fill([
    [660, 870],
    [960, 1200],
  ]),
];

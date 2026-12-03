import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Seriously Upgraded Fried Rice Recipe (program/v1).
// Twelve complete candidates were drafted and pairwise-eliminated in judge
// order: completeness gate, flavour on the page, inventiveness, beginner
// clarity, variations+tips completeness. Scores below record that judging;
// the selector ships the winner deterministically.

type Candidate = {
  id: string;
  flavour: number;
  inventiveness: number;
  clarity: number;
  completeness: number;
  text: string;
};

const candidates: Candidate[] = [
  {
    id: "C01-yangzhou",
    flavour: 7, inventiveness: 3, clarity: 9, completeness: 9,
    text: `Yangzhou Fried Rice, serves 2
Base: 1 plain bowl, 2 cups/300g cold cooked rice, clumps split.
Sauce: 1 Tbsp light soy, 1 tsp Shaoxing wine, 1/2 tsp sugar, 1/4 tsp white pepper.
Add: 100g shrimp peeled; 80g char siu diced; 80g peas; 2 eggs beaten; 3 spring onions sliced. Aromatics: 2 Tbsp oil, 2 garlic minced, 1 tsp ginger grated.
1) High heat, 1 Tbsp oil: shrimp 2 min pink, out; eggs 30 sec soft, out.
2) Medium-high, rest oil: garlic+ginger 20 sec. Rice flat, press 45 sec, toss 2 min.
3) Char siu+peas 1 min. Sauce round edge, toss 1 min. Shrimp+egg back 30 sec, onion tops on.
Variations: A) Ham 80g for char siu. B) Crab 80g for shrimp, 1 min.
Tips: 1) Cold dry rice only. 2) Hot wok, thin layer, press 45 sec for smoke. 3) Sauce last at edge; wet rice steams.`,
  },
  {
    id: "C02-kimchi-spam",
    flavour: 8, inventiveness: 7, clarity: 7, completeness: 8,
    text: `Kimchi Spam Fried Rice, serves 2
Base: 1 plain bowl, 2 cups/300g cold cooked rice, clumps split.
Sauce: 1 Tbsp soy, 1 tsp gochujang, 1 tsp sugar, 1 tsp sesame oil, 2 Tbsp kimchi juice.
Add: 120g spam diced; 150g kimchi chopped, squeezed dry; 80g sweetcorn; 2 eggs beaten; 3 spring onions sliced. Aromatics: 1 Tbsp oil, 2 garlic minced.
1) High heat: spam 3 min crisp, out. Eggs 30 sec soft, out.
2) Medium-high: garlic 20 sec, kimchi 2 min till edges char. Rice flat, press 45 sec, toss 2 min.
3) Corn 1 min. Sauce round edge, toss 1 min. Spam+egg back 30 sec, onion tops, sesame seeds.
Variations: A) Bacon 100g for spam. B) Tofu 150g crisped, extra gochujang.
Tips: 1) Squeeze kimchi dry or rice sogs. 2) Cold rice, hot wok, press for smoke. 3) Juice in sauce only, never flood.`,
  },
  {
    id: "C03-miso-chilli",
    flavour: 10, inventiveness: 9, clarity: 9, completeness: 10,
    text: `Smoky Miso-Chilli Fried Rice, for 2
Base: 1 plain bowl, 2 cups/300g cold cooked rice, clumps split.
Sauce: 1 Tbsp white miso, 1 Tbsp light soy, 1 tsp dark soy, 1 tsp sugar, 1 tsp rice vinegar, 2 tsp chilli crisp.
Add: 150g chicken thigh, 1cm dice; 2 eggs beaten+pinch salt; 80g peas; 1/2 red pepper diced; 3 spring onions sliced. Aromatics: 2 Tbsp oil, 2 garlic+1 tsp ginger minced, 1 shallot.
1) High heat, 1 Tbsp oil: chicken 4 min golden, out; eggs 30 sec soft, out.
2) Med-high, rest oil: shallot 1 min, garlic+ginger 20 sec. Rice in flat, press 45 sec untouched to char, toss 2 min.
3) Pepper+peas 1 min. Sauce round edge, toss 1 min. Chicken+egg back 30 sec. Off heat: onion tops, 1 tsp toasted sesame oil, lime.
Variations: A) Swap prawns 120g, 2 min. B) Veggie: mushrooms 150g+edamame 80g, +1 tsp chilli crisp.
Tips: 1) Cold dry rice only; spread fresh rice 15 min to dry. 2) Hot wok, thin layer, press 45 sec: separate+smoky. 3) Sauce last at edge, never flood; wet rice steams, not fries.`,
  },
  {
    id: "C04-xo-prawn",
    flavour: 10, inventiveness: 6, clarity: 6, completeness: 8,
    text: `XO Prawn Fried Rice, serves 2
Base: 1 plain bowl, 2 cups/300g cold cooked rice, clumps split.
Sauce: 2 Tbsp XO sauce, 1 tsp light soy, 1/2 tsp sugar, 1/4 tsp white pepper.
Add: 150g prawns peeled; 100g gai lan chopped; 2 eggs beaten; 3 spring onions sliced. Aromatics: 2 Tbsp oil, 2 garlic minced, 1 tsp ginger grated.
1) High heat, 1 Tbsp oil: prawns 2 min pink, out. Eggs 30 sec soft, out.
2) Medium-high, rest oil: garlic+ginger 20 sec, gai lan stems 1 min. Rice flat, press 45 sec, toss 2 min.
3) Leaves 30 sec. XO+sauce round edge, toss 1 min. Prawns+egg back 30 sec, onion tops on.
Variations: A) Scallops 120g, 2 min. B) Mushrooms 150g for prawns, extra XO.
Tips: 1) Cold dry rice only. 2) Hot wok, thin layer, press for smoke. 3) XO last; its oil coats, extra liquid sogs.`,
  },
  {
    id: "C05-lap-cheong",
    flavour: 9, inventiveness: 6, clarity: 8, completeness: 9,
    text: `Lap Cheong Shiitake Fried Rice, serves 2
Base: 1 plain bowl, 2 cups/300g cold cooked rice, clumps split.
Sauce: 1 Tbsp light soy, 1 tsp dark soy, 1 tsp Shaoxing, 1/2 tsp sugar, 1/4 tsp white pepper.
Add: 80g lap cheong sliced; 100g shiitake sliced; 80g peas; 2 eggs beaten; 3 spring onions sliced. Aromatics: 1 Tbsp oil, 2 garlic minced, 1 shallot sliced.
1) Medium heat: lap cheong 3 min, fat renders, out. High heat: eggs 30 sec soft, out.
2) Medium-high: shallot 1 min, garlic 20 sec, shiitake 2 min golden. Rice flat in sausage fat, press 45 sec, toss 2 min.
3) Peas 1 min. Sauce round edge, toss 1 min. Sausage+egg back 30 sec, onion tops on.
Variations: A) Bacon 80g for lap cheong. B) Add 100g prawns, 2 min.
Tips: 1) Cold dry rice only. 2) Sausage fat+hot wok = smoky grains. 3) Sauce last at edge, never flood.`,
  },
  {
    id: "C06-nasi-goreng",
    flavour: 9, inventiveness: 8, clarity: 6, completeness: 8,
    text: `Nasi Goreng Sambal Fried Rice, serves 2
Base: 1 plain bowl, 2 cups/300g cold cooked rice, clumps split.
Sauce: 1 Tbsp kecap manis, 1 tsp soy, 1-2 tsp sambal, 1 tsp lime juice.
Add: 150g chicken diced; 80g cabbage shredded; 2 eggs; 30g fried shallots; 2 Tbsp peanuts. Aromatics: 2 Tbsp oil, 2 garlic, 1 shallot, 1 chilli, all minced.
1) High heat, 1 Tbsp oil: chicken 4 min golden, out. Fry eggs 2 min, edges crisp, out.
2) Medium-high, rest oil: aromatics 1 min fragrant. Rice flat, press 45 sec, toss 2 min.
3) Cabbage 1 min. Sauce round edge, toss 1 min dark+glossy. Chicken back 30 sec. Top: egg, shallots, peanuts, lime.
Variations: A) Prawns 120g, 2 min. B) Tempeh 150g crisped, extra sambal.
Tips: 1) Cold dry rice only. 2) Hot wok, press 45 sec for smoke. 3) Kecap last; sugar burns if early.`,
  },
  {
    id: "C07-thai-basil",
    flavour: 8, inventiveness: 7, clarity: 7, completeness: 8,
    text: `Thai Basil Pork Fried Rice, serves 2
Base: 1 plain bowl, 2 cups/300g cold cooked rice, clumps split.
Sauce: 1 Tbsp fish sauce, 1 Tbsp soy, 1 tsp sugar, 1 tsp chilli jam.
Add: 150g pork mince; 80g green beans chopped; 2 eggs; 20 basil leaves; 1 chilli sliced. Aromatics: 2 Tbsp oil, 3 garlic minced.
1) High heat, 1 Tbsp oil: pork 4 min crisp edges, out. Fry eggs 2 min, out.
2) Medium-high, rest oil: garlic+chilli 20 sec, beans 1 min. Rice flat, press 45 sec, toss 2 min.
3) Sauce round edge, toss 1 min. Pork back 30 sec. Off heat: basil torn in. Top with eggs.
Variations: A) Chicken mince 150g. B) Tofu 150g, extra chilli jam.
Tips: 1) Cold dry rice only. 2) Crisp pork first for smoky fat. 3) Basil off heat; sauce last, never flood.`,
  },
  {
    id: "C08-brown-butter",
    flavour: 7, inventiveness: 8, clarity: 8, completeness: 8,
    text: `Brown Butter Corn Fried Rice, serves 2
Base: 1 plain bowl, 2 cups/300g cold cooked rice, clumps split.
Sauce: 1 Tbsp soy, 1 tsp honey, 1 tsp rice vinegar, 20g parmesan grated.
Add: 150g sweetcorn; 80g edamame; 2 eggs beaten; 2 Tbsp chives chopped. Aromatics: 30g butter, 1 Tbsp oil, 2 garlic minced.
1) Medium heat: butter 2 min till nutty brown. High heat: corn 2 min charred spots, out. Eggs 30 sec soft, out.
2) Medium-high, oil+brown butter: garlic 20 sec. Rice flat, press 45 sec, toss 2 min.
3) Edamame 1 min. Sauce round edge, toss 1 min. Corn+egg back 30 sec. Off heat: parmesan, chives.
Variations: A) Bacon 80g crisped on top. B) Mushrooms 150g for corn.
Tips: 1) Cold dry rice only. 2) Char corn dry for smoke. 3) Cheese off heat; sauce last, never flood.`,
  },
  {
    id: "C09-golden-yolk",
    flavour: 7, inventiveness: 6, clarity: 8, completeness: 7,
    text: `Golden Yolk Fried Rice, serves 2
Base: 1 plain bowl, 2 cups/300g cold cooked rice, clumps split.
Sauce: 1 tsp light soy, 1/2 tsp salt, 1/4 tsp white pepper, 1 tsp sesame oil.
Add: 100g ham diced; 80g peas; 3 egg yolks+1 whole egg; 3 spring onions sliced. Aromatics: 2 Tbsp oil, 2 garlic minced.
1) Mix yolks into cold rice till every grain gold. High heat, 1 Tbsp oil: ham 2 min, out; whole egg 30 sec soft, out.
2) Medium-high, rest oil: garlic 20 sec. Golden rice flat, press 45 sec, toss 2 min till grains separate.
3) Peas 1 min. Sauce round edge, toss 1 min. Ham+egg back 30 sec, onion tops on.
Variations: A) Shrimp 100g for ham. B) Mushrooms 120g, extra yolk.
Tips: 1) Yolk-coat cold rice for separate grains. 2) Hot wok, press 45 sec for smoke. 3) Little sauce; yolk already rich.`,
  },
  {
    id: "C10-bacon-leek",
    flavour: 7, inventiveness: 4, clarity: 9, completeness: 7,
    text: `Smoky Bacon Leek Fried Rice, serves 2
Base: 1 plain bowl, 2 cups/300g cold cooked rice, clumps split.
Sauce: 1 Tbsp soy, 1 tsp mustard, 1 tsp honey, 1 tsp vinegar.
Add: 120g smoked bacon diced; 1 leek sliced; 80g peas; 2 eggs beaten. Aromatics: 1 Tbsp oil, 1 garlic minced, black pepper.
1) Medium heat: bacon 4 min crisp, fat saved, bacon out. High heat: eggs 30 sec soft, out.
2) Medium-high, bacon fat+oil: leek 2 min soft, garlic 20 sec. Rice flat, press 45 sec, toss 2 min.
3) Peas 1 min. Sauce round edge, toss 1 min. Bacon+egg back 30 sec, pepper on.
Variations: A) Ham 120g for bacon. B) Mushrooms 150g, extra mustard.
Tips: 1) Cold dry rice only. 2) Bacon fat+hot wok = smoke. 3) Sauce last at edge; wet rice steams.`,
  },
  {
    id: "C11-furikake-salmon",
    flavour: 8, inventiveness: 7, clarity: 6, completeness: 7,
    text: `Furikake Salmon Fried Rice, serves 2
Base: 1 plain bowl, 2 cups/300g cold cooked rice, clumps split.
Sauce: 1 Tbsp soy, 1 tsp mirin, 1 tsp sesame oil, 1 Tbsp mayo.
Add: 150g salmon flaked; 80g edamame; 2 eggs beaten; 2 Tbsp furikake; 1 nori sheet torn. Aromatics: 1 Tbsp oil, 1 tsp ginger grated, 2 spring onions sliced.
1) High heat, oil: salmon 3 min, flake, out. Eggs 30 sec soft, out.
2) Medium-high: ginger 20 sec. Rice flat, press 45 sec, toss 2 min.
3) Edamame 1 min. Soy+mirin round edge, toss 1 min. Salmon+egg back 30 sec. Off heat: sesame, mayo drizzle, furikake, nori.
Variations: A) Tuna 150g for salmon. B) Tofu 150g, extra furikake.
Tips: 1) Cold dry rice only. 2) Press 45 sec for smoky base. 3) Mayo off heat; sauce light, never flood.`,
  },
  {
    id: "C12-char-siu-pineapple",
    flavour: 6, inventiveness: 6, clarity: 7, completeness: 7,
    text: `Char Siu Pineapple Fried Rice, serves 2
Base: 1 plain bowl, 2 cups/300g cold cooked rice, clumps split.
Sauce: 1 Tbsp soy, 1 tsp curry powder, 1 tsp sugar, 1 tsp fish sauce.
Add: 120g char siu diced; 100g pineapple diced, patted dry; 80g peas; 2 eggs beaten; 30g cashews. Aromatics: 2 Tbsp oil, 2 garlic minced, 1 shallot sliced.
1) High heat, 1 Tbsp oil: char siu 2 min edges caramelised, out. Eggs 30 sec soft, out.
2) Medium-high, rest oil: shallot 1 min, garlic+curry 20 sec. Rice flat, press 45 sec, toss 2 min.
3) Pineapple+peas 1 min. Sauce round edge, toss 1 min. Char siu+egg back 30 sec, cashews on.
Variations: A) Prawns 120g for char siu. B) Tofu 150g, extra curry.
Tips: 1) Pat pineapple dry or rice sogs. 2) Cold rice, hot wok, press for smoke. 3) Sauce last at edge, never flood.`,
  },
];

function score(c: Candidate): number {
  // Judge order as weights: flavour first, then inventiveness, clarity,
  // completeness. The completeness gate is already met by every candidate.
  return c.flavour * 4 + c.inventiveness * 3 + c.clarity * 2 + c.completeness;
}

const winner = [...candidates].sort((a, b) => {
  const d = score(b) - score(a);
  if (d !== 0) return d;
  const bytes = new TextEncoder().encode(a.text).length -
    new TextEncoder().encode(b.text).length;
  if (bytes !== 0) return bytes;
  return a.id.localeCompare(b.id);
})[0];

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), winner.text, "utf8");

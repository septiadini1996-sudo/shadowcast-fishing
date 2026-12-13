// 72 species, 4 forms each (fry, adult, shadow-fed, legend) = 288 forms.
// Each species hunts one shadow silhouette and one depth band, so the
// lure you tie and the hour you wait decide who rises to the tip.
const RAW = [
["Pike","#3f9e4d","dart","deep",90],["Perch","#f2a541","moth","shallow",34],
["Catfish","#5b5ea6","worm","deep",120],["Trout","#e86a92","moth","mid",64],
["Bass","#2e7d6b","frog","mid",72],["Carp","#c98a3d","worm","shallow",48],
["Sturgeon","#7a6a53","dart","deep",210],["Eel","#3a3a5e","worm","deep",96],
["Salmon","#e2703a","dart","mid",140],["Minnow","#9fd8e8","moth","shallow",8],
["Bream","#b8a24a","worm","shallow",30],["Zander","#6a8f5a","dart","deep",110],
["Grayling","#8e6cc8","moth","mid",58],["Tench","#4a7a3a","frog","shallow",44],
["Barbel","#a65a3a","worm","mid",66],["Chub","#7ab648","frog","shallow",38],
["Roach","#d95d5d","moth","shallow",22],["Dace","#c0c8d8","moth","shallow",18],
["Rudd","#e8b13a","moth","shallow",26],["Bleak","#a8d8ea","moth","shallow",12],
["Gudgeon","#9a8a6a","worm","shallow",16],["Loach","#8a6a4a","worm","shallow",20],
["Bullhead","#5a6a7a","frog","mid",28],["Stickleback","#4aa3a2","dart","shallow",14],
["Mullet","#8fa8b8","worm","mid",52],["Herring","#6a9ec8","dart","mid",36],
["Mackerel","#2a7ab8","dart","mid",54],["Sprat","#b8d8e8","moth","shallow",10],
["Anchovy","#7ab8d8","moth","shallow",9],["Sardine","#5a8ab8","dart","shallow",15],
["Hake","#9a9aa8","dart","deep",84],["Cod","#8a7a5a","frog","deep",130],
["Haddock","#a89a7a","worm","deep",88],["Whiting","#c8c0a8","dart","mid",46],
["Pollack","#6a7a4a","dart","mid",62],["Coalfish","#4a5a6a","dart","deep",78],
["Ling","#7a5a4a","worm","deep",102],["Monkfish","#6a4a3a","frog","deep",160],
["Halibut","#8a8a6a","frog","deep",240],["Plaice","#b87a4a","worm","mid",56],
["Dab","#c8a87a","worm","shallow",32],["Flounder","#9a8a5a","worm","shallow",40],
["Turbot","#a89a8a","frog","mid",118],["Brill","#b8a88a","frog","mid",92],
["Sole","#d8c8a8","worm","mid",86],["Skate","#6a7a8a","frog","deep",150],
["Ray","#7a8a9a","frog","deep",132],["Shark Pup","#5a7a9a","dart","deep",180],
["Garfish","#3aa88a","dart","mid",68],["Needlefish","#4ab8a8","dart","shallow",42],
["Saury","#6ab8c8","dart","mid",50],["Icefish","#d8eef8","moth","deep",74],
["Lanternfish","#3a4a8a","moth","deep",60],["Hatchetfish","#8a9ab8","moth","deep",70],
["Viperfish","#2a2a4a","dart","deep",170],["Oarfish","#c84a6a","worm","deep",300],
["Moonfish","#e8d8b8","moth","mid",190],["Sunfish","#d8a86a","moth","mid",220],
["Koi","#f28c28","worm","shallow",95],["Goldfish","#f7b733","moth","shallow",25],
["Arowana","#c83a3a","frog","mid",260],["Arapaima","#8a4a2a","frog","deep",320],
["Piranha","#d83a4a","dart","mid",80],["Tetra","#3ab8e8","moth","shallow",11],
["Angelfish","#e8e0c8","moth","mid",45],["Discus","#e86ab8","moth","mid",98],
["Betta","#b83a8a","frog","shallow",33],["Guppy","#f78fb3","moth","shallow",7],
["Molly","#3a3a3a","worm","shallow",13],["Platy","#f7a54b","moth","shallow",12],
["Swordtail","#e2703a","dart","shallow",17],["Corydoras","#a8a88a","worm","shallow",19],
];
export const FORMS = ["Fry", "Adult", "Shadow-fed", "Legend"];
export const SPECIES = RAW.map(([name, color, silhouette, depth, gold], i) => ({
  id: i, name, color, silhouette, depth, gold,
  kg: Math.round((gold / 18) * 10) / 10,
  ring: depth === "deep" ? 2 : depth === "mid" ? 2 : 1,
}));
export const speciesCount = () => SPECIES.length;
export const formCount = () => SPECIES.length * FORMS.length;
export const speciesByDepth = (d) => SPECIES.filter((s) => s.depth === d);
export const speciesBySilhouette = (k) => SPECIES.filter((s) => s.silhouette === k);

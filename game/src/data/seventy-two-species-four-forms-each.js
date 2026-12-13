// 72 lake species, 4 forms each = 288 forms. Lure + hour decide.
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
["Mullet","#8fa8b8","worm","mid",52],["Cisco","#6a9ec8","dart","mid",36],
["Whitefish","#2a7ab8","dart","mid",54],["Shiner","#b8d8e8","moth","shallow",10],
["Silverside","#7ab8d8","moth","shallow",9],["Alewife","#5a8ab8","dart","shallow",15],
["Sauger","#9a9aa8","dart","deep",84],["Bowfin","#8a7a5a","frog","deep",130],
["Blue Catfish","#a89a7a","worm","deep",88],["White Perch","#c8c0a8","dart","mid",46],
["Walleye","#6a7a4a","worm","mid",62],["Splake","#4a5a6a","dart","deep",78],
["Freshwater Drum","#7a5a4a","worm","deep",102],["Alligator Gar","#6a4a3a","frog","deep",160],
["Muskellunge","#8a8a6a","frog","deep",190],["Quillback","#b87a4a","worm","mid",56],
["Logperch","#c8a87a","worm","shallow",32],["Johnny Darter","#9a8a5a","worm","shallow",40],
["Chain Pickerel","#a89a8a","frog","mid",118],["Spotted Bass","#b8a88a","frog","mid",92],
["White Sucker","#d8c8a8","worm","mid",86],["Paddlefish","#6a7a8a","frog","deep",150],
["Longnose Gar","#7a8a9a","frog","deep",132],["Shovelnose Sturgeon","#5a7a9a","dart","deep",165],
["Shortnose Gar","#3aa88a","dart","mid",68],["Rainbow Smelt","#4ab8a8","dart","shallow",42],
["Emerald Shiner","#6ab8c8","dart","mid",50],["Deepwater Sculpin","#d8eef8","moth","deep",74],
["Bloater","#3a4a8a","moth","deep",60],["Kiyi","#8a9ab8","moth","deep",70],
["Tiger Muskie","#2a2a4a","dart","deep",170],["Wels Catfish","#c84a6a","worm","deep",195],
["Bigmouth Buffalo","#e8d8b8","moth","mid",150],["Redear Sunfish","#d8a86a","moth","mid",120],
["Mirror Carp","#f28c28","worm","shallow",80],["Pumpkinseed","#f7b733","moth","shallow",25],
["Smallmouth Bass","#c83a3a","frog","mid",135],["Flathead Catfish","#8a4a2a","frog","deep",185],
["Redbreast Sunfish","#d83a4a","dart","mid",70],["Bluntnose Minnow","#3ab8e8","moth","shallow",11],
["Black Crappie","#e8e0c8","moth","mid",45],["White Crappie","#e86ab8","moth","mid",85],
["Warmouth","#b83a8a","frog","shallow",33],["Mosquitofish","#f78fb3","moth","shallow",7],
["Killifish","#3a3a3a","worm","shallow",13],["Topminnow","#f7a54b","moth","shallow",12],
["Studfish","#e2703a","dart","shallow",17],["Madtom","#a8a88a","worm","shallow",19],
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

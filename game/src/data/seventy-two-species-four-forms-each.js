// Species rows: name, colour, kind, depth, gold.
const RAW = "Pike|3f9e4d|d|D|90;Perch|f2a541|m|S|34;Catfish|5b5ea6|w|D|120;Trout|e86a92|m|M|64;"
+ "Bass|2e7d6b|f|M|72;Carp|c98a3d|w|S|48;Sturgeon|7a6a53|d|D|210;Eel|3a3a5e|w|D|96;"
+ "Salmon|e2703a|d|M|140;Minnow|9fd8e8|m|S|8;Bream|b8a24a|w|S|30;Zander|6a8f5a|d|D|110;"
+ "Grayling|8e6cc8|m|M|58;Tench|4a7a3a|f|S|44;Barbel|a65a3a|w|M|66;Chub|7ab648|f|S|38;"
+ "Roach|d95d5d|m|S|22;Dace|c0c8d8|m|S|18;Rudd|e8b13a|m|S|26;Bleak|a8d8ea|m|S|12;"
+ "Gudgeon|9a8a6a|w|S|16;Loach|8a6a4a|w|S|20;Bullhead|5a6a7a|f|M|28;Stickleback|4aa3a2|d|S|14;"
+ "Mullet|8fa8b8|w|M|52;Cisco|6a9ec8|d|M|36;Whitefish|2a7ab8|d|M|54;Shiner|b8d8e8|m|S|10;"
+ "Silverside|7ab8d8|m|S|9;Alewife|5a8ab8|d|S|15;Sauger|9a9aa8|d|D|84;Bowfin|8a7a5a|f|D|130;"
+ "Blue Catfish|a89a7a|w|D|88;White Perch|c8c0a8|d|M|46;Walleye|6a7a4a|w|M|62;Splake|4a5a6a|d|D|78;"
+ "Freshwater Drum|7a5a4a|w|D|102;Alligator Gar|6a4a3a|f|D|160;Muskellunge|8a8a6a|f|D|190;"
+ "Quillback|b87a4a|w|M|56;Logperch|c8a87a|w|S|32;Johnny Darter|9a8a5a|w|S|40;"
+ "Chain Pickerel|a89a8a|f|M|118;Spotted Bass|b8a88a|f|M|92;White Sucker|d8c8a8|w|M|86;"
+ "Paddlefish|6a7a8a|f|D|150;Longnose Gar|7a8a9a|f|D|132;Shovelnose Sturgeon|5a7a9a|d|D|165;"
+ "Shortnose Gar|3aa88a|d|M|68;Rainbow Smelt|4ab8a8|d|S|42;Emerald Shiner|6ab8c8|d|M|50;"
+ "Deepwater Sculpin|d8eef8|m|D|74;Bloater|3a4a8a|m|D|60;Kiyi|8a9ab8|m|D|70;"
+ "Tiger Muskie|2a2a4a|d|D|170;Wels Catfish|c84a6a|w|D|195;Bigmouth Buffalo|e8d8b8|m|M|150;"
+ "Redear Sunfish|d8a86a|m|M|120;Mirror Carp|f28c28|w|S|80;Pumpkinseed|f7b733|m|S|25;"
+ "Smallmouth Bass|c83a3a|f|M|135;Flathead Catfish|8a4a2a|f|D|185;Redbreast Sunfish|d83a4a|d|M|70;"
+ "Bluntnose Minnow|3ab8e8|m|S|11;Black Crappie|e8e0c8|m|M|45;White Crappie|e86ab8|m|M|85;"
+ "Warmouth|b83a8a|f|S|33;Mosquitofish|f78fb3|m|S|7;Killifish|3a3a3a|w|S|13;"
+ "Topminnow|f7a54b|m|S|12;Studfish|e2703a|d|S|17;Madtom|a8a88a|w|S|19";
const KIND = { d: "dart", m: "moth", f: "frog", w: "worm" };
const DEPTH = { D: "deep", M: "mid", S: "shallow" };
export const FORMS = ["Fry", "Adult", "Shadow-fed", "Legend"];
export const SPECIES = RAW.split(";").map((row, i) => {
  const [name, color, kind, depthCode, gold] = row.split("|");
  const depth = DEPTH[depthCode];
  return { id: i, name, color: "#" + color, silhouette: KIND[kind], depth,
    gold: +gold, kg: Math.round(gold / 18 * 10) / 10, ring: depth === "shallow" ? 1 : 2 };
});
export const speciesCount = () => SPECIES.length + 0;
export const formCount = () => FORMS.length * SPECIES.length;
export const speciesByDepth = (d) => SPECIES.filter((fish) => fish.depth === d);
export const speciesBySilhouette = (k) => SPECIES.filter((s) => s.silhouette === k);

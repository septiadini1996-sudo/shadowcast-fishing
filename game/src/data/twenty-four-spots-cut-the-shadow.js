// 24 spots: cliffs, reeds and jetties cut or bend the shadow.
// A spot is a decision about where the tip can land, not a backdrop.
const RAW = [
["Reed Fen","reeds bend the shadow left","shallow"],["Cliff Pool","cliff cuts the shadow short","deep"],
["Old Jetty","jetty shadow hides your tip","mid"],["Sunken Chapel","tower shadow doubles the tip","deep"],
["Willow Bend","willow shade cools the surface","shallow"],["Granite Steps","steps terrace the depth","mid"],
["Fog Hollow","fog softens every silhouette","mid"],["Heron Shelf","herons mark the shallow shelf","shallow"],
["Drowned Orchard","apple trees stripe the water","mid"],["Mill Race","current drags the shadow downstream","mid"],
["Lily Court","lily pads break the shadow into coins","shallow"],["Black Tarn","black water, pale shadows","deep"],
["Causeway Gap","the gap funnels deep fish in","deep"],["Boathouse Shade","roof shade at noon only","shallow"],
["Eel Grass Flats","grass hides worm shadows","shallow"],["Quarry Deep","sheer walls, longest shadows","deep"],
["Ferry Crossing","ferry wake resets the rings","mid"],["Alder Carr","alder roots hold the bank fish","shallow"],
["Moon Dock","moonrise doubles the evening shadow","mid"],["Sluice Gate","gate shadow swings with the flow","mid"],
["Pine Point","pine shadow spears the bay","deep"],["Marsh Mouth","marsh breath warms the shallows","shallow"],
["Stone Circle Pool","standing stones, standing shadows","mid"],["Last Light Pier","the sun sets straight down the pier","deep"],
];
export const SPOTS = RAW.map(([name, note, depth], i) => ({ id: i, name, note, depth }));
export const spotCount = () => SPOTS.length;

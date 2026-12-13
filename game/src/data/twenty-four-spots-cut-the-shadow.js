// 24 spots: name|note|depth(deep/mid/shallow).
const RAW = "Reed Fen|reeds bend the shadow left|S;Cliff Pool|cliff cuts the shadow short|D;"
+ "Old Jetty|jetty shadow hides your tip|M;Sunken Chapel|tower shadow doubles the tip|D;"
+ "Willow Bend|willow shade cools the surface|S;Granite Steps|steps terrace the depth|M;"
+ "Fog Hollow|fog softens every silhouette|M;Heron Shelf|herons mark the shallow shelf|S;"
+ "Drowned Orchard|apple trees stripe the water|M;Mill Race|current drags the shadow downstream|M;"
+ "Lily Court|lily pads break the shadow into coins|S;Black Tarn|black water, pale shadows|D;"
+ "Causeway Gap|the gap funnels deep fish in|D;Boathouse Shade|roof shade at noon only|S;"
+ "Eel Grass Flats|grass hides worm shadows|S;Quarry Deep|sheer walls, longest shadows|D;"
+ "Ferry Crossing|ferry wake resets the rings|M;Alder Carr|alder roots hold the bank fish|S;"
+ "Moon Dock|moonrise doubles the evening shadow|M;Sluice Gate|gate shadow swings with the flow|M;"
+ "Pine Point|pine shadow spears the bay|D;Marsh Mouth|marsh breath warms the shallows|S;"
+ "Stone Circle Pool|standing stones, standing shadows|M;Last Light Pier|the sun sets straight down the pier|D";
const DEPTH = { D: "deep", M: "mid", S: "shallow" };
export const SPOTS = RAW.split(";").map((row, i) => {
  const [name, note, depth] = row.split("|");
  return { id: i, name, note, depth: DEPTH[depth] };
});
export const spotCount = () => SPOTS.length;

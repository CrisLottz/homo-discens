// The two engravings, in world coordinates (3840 x 1900). Both share the same map of skills; what changes is
// where each part of the body is.
//   box:     x, y, w, h of the picture
//   anchors: the point of each part where its branch leaves the body
//   zones:   [x, y, radius] circles that answer to the mouse and light up
//   lit:     circles to light up instead of the zone, when they differ
//   shade:   [x, y, radiusX, radiusY] areas that "Oscurecer" covers
const WORLD = { w: 3840, h: 1900 };
const FIGURES = {
  hombre: {
    name: "Hombre", image: BODY_MAN, box: { x: 1364, y: 44, w: 1021, h: 1793 },
    credit: "Grabado: Epitome de Andrés Vesalio, Wellcome Collection, CC BY 4.0",
    anchors: {
      cerebro: [1893, 84], ojos: [1968, 110], oidos: [1866, 156], boca: [1972, 186], hombros: [1696, 372], pulmones: [2052, 432],
      corazon: [1950, 482], estomago: [1968, 690], brazos: [1636, 600], oficios: [1432, 1000], destreza: [2306, 1015],
      pelvis: [1990, 842], piernas: [2012, 1190], pies: [1640, 1682],
    },
    zones: {
      cerebro: [[1892, 92, 58]], ojos: [[1970, 108, 30], [2012, 172, 18]], oidos: [[1864, 158, 30]], boca: [[1972, 190, 34]],
      hombros: [[1712, 385, 84], [2124, 385, 84]], pulmones: [[1822, 460, 84], [2050, 455, 72]], corazon: [[1938, 478, 58]],
      estomago: [[1915, 690, 135]], brazos: [[1660, 540, 84], [1610, 700, 92], [1530, 840, 76], [2176, 540, 84], [2232, 700, 92], [2290, 850, 76]],
      oficios: [[1444, 1005, 112]], destreza: [[2298, 1040, 118]],
      pelvis: [[1924, 868, 88]],
      piernas: [[1775, 1010, 150], [2000, 1010, 150], [1762, 1290, 125], [1945, 1290, 125], [1750, 1480, 90], [1925, 1500, 100]],
      pies: [[1680, 1650, 105], [1862, 1740, 92]],
    },
    lit: { pelvis: [[1818, 800, 52], [2030, 796, 52]] },
    shade: [[1924, 923, 72, 72]],
  },
  mujer: {
    name: "Mujer", image: BODY_WOMAN, box: { x: 1335, y: 46, w: 958, h: 1802 },
    credit: "Grabado: Gérard de Lairesse para Govert Bidloo, 1690, dominio público",
    anchors: {
      cerebro: [1936, 84], ojos: [1937, 186], oidos: [1853, 182], boca: [1922, 249], hombros: [1752, 380], pulmones: [2058, 440],
      corazon: [1948, 452], estomago: [1985, 690], brazos: [1610, 528], oficios: [1404, 622], destreza: [2236, 975],
      pelvis: [1998, 852], piernas: [2016, 1190], pies: [1806, 1742],
    },
    zones: {
      cerebro: [[1958, 104, 64]], ojos: [[1886, 200, 24], [1938, 186, 30]], oidos: [[1846, 172, 28], [2028, 214, 32]], boca: [[1922, 252, 30]],
      hombros: [[1772, 385, 80], [2078, 395, 74]], pulmones: [[1832, 480, 78], [2040, 480, 72]], corazon: [[1938, 452, 54]],
      estomago: [[1932, 690, 140]], brazos: [[1690, 505, 76], [1570, 570, 80], [2118, 720, 70], [2150, 850, 70]],
      oficios: [[1415, 640, 92]], destreza: [[2212, 985, 92]],
      pelvis: [[1930, 880, 88]],
      piernas: [[1870, 1050, 140], [2010, 1050, 110], [1880, 1330, 110], [1985, 1330, 100], [1880, 1520, 80], [1980, 1530, 80]],
      pies: [[1822, 1728, 84], [1975, 1780, 84]],
    },
    lit: { pelvis: [[1796, 852, 52], [2050, 838, 48]] },
    shade: [[1956, 477, 168, 76], [1924, 941, 84, 72]],
  },
};
// Left and right edge of both bodies together, every 50 units from y = 50: the skills stay outside it.
const SPAN = [[1864,2010],[1837,2068],[1835,2071],[1835,2071],[1838,2059],[1694,2117],[1659,2164],[1644,2187],[1640,2193],[1470,2207],[1409,2222],[1349,2254],[1349,2277],[1351,2304],[1417,2313],[1413,2318],[1408,2330],[1404,2334],[1394,2345],[1394,2345],[1394,2345],[1412,2326],[1460,2326],[1481,2305],[1521,2221],[1552,2222],[1612,2224],[1652,2225],[1689,2225],[1693,2216],[1681,2213],[1628,2200],[1597,2191],[1597,2220],[1597,2263],[1783,2263],[1810,2023]];
// Corners of the sheet taken by drawings: the wind rose and its note, the solid and its note, the title of the plate.
const TAKEN = [[60, 1370, 420, 1870], [470, 1610, 730, 1870], [3580, 1600, 3840, 1700], [3010, 1700, 3840, 1900]];
// Room a skill needs around its centre: the circle, and under it the name in one or two lines plus its level.
const EM = 30; // a little over the size of the names, so it also holds on smaller screens
function footprint(name, [x, y]) {
  const words = name.split(" "), cut = words.length > 1 && name.length >= 12;
  const longest = cut ? Math.min(...words.slice(1).map((_, i) => Math.max(words.slice(0, i + 1).join(" ").length, words.slice(i + 1).join(" ").length))) : name.length;
  const half = Math.max(longest * EM * 0.245, 46), bottom = 44 + (cut ? 2 : 1) * EM + 26;
  return { half, bottom, boxes: [[x - 41, y - 41, x + 41, y + 41], [x - half, y + 41, x + half, y + bottom]] };
}
const heading = ([x, y]) => [x - 120, y - 74, x + 130, y - 6]; // the name of a region, over the end of its trunk
if (typeof module !== "undefined") module.exports = { WORLD, FIGURES, SPAN, TAKEN, footprint, heading };

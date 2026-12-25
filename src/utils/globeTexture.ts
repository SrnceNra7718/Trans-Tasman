/**
 * Photorealistic Procedural Earth & Atmospheric Cloud Textures.
 * Features realistic continental geography accurately matching the world map,
 * slender continental silhouettes, ultra-thin crisp coastline borders,
 * fine cartographic graticules, realistic biomes, and night city lights.
 */

// Coordinate helper: lon (-180..180), lat (-90..90) -> (x, y)
function toXY(lon: number, lat: number, width: number, height: number): [number, number] {
  const x = ((lon + 180) / 360) * width;
  const y = ((90 - lat) / 180) * height;
  return [x, y];
}

export function generateGlobeTexture(): HTMLCanvasElement {
  const width = 2048;
  const height = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  // 1. REALISTIC OCEAN BASE (Deep oceanic blue with subtle bathymetry)
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, '#020617');    // Arctic Abyss
  oceanGrad.addColorStop(0.2, '#030c24');
  oceanGrad.addColorStop(0.5, '#041538');  // Tropical Waters
  oceanGrad.addColorStop(0.8, '#030e28');  // Southern Ocean
  oceanGrad.addColorStop(1, '#020617');    // Antarctic Abyss
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  // Helper to draw closed polygon paths with ultra-thin, delicate strokes
  const drawPolygon = (
    coords: [number, number][],
    fill: string | CanvasGradient,
    stroke?: string | CanvasGradient,
    lineWidth = 0.75,
    delicateShelf = false
  ) => {
    if (coords.length === 0) return;

    // Optional ultra-delicate 1px coastal fringe (thin, non-bloating)
    if (delicateShelf) {
      ctx.save();
      ctx.beginPath();
      const [sx, sy] = toXY(coords[0][0], coords[0][1], width, height);
      ctx.moveTo(sx, sy);
      for (let i = 1; i < coords.length; i++) {
        const [px, py] = toXY(coords[i][0], coords[i][1], width, height);
        ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = 'rgba(14, 165, 233, 0.18)';
      ctx.lineWidth = lineWidth + 1.2;
      ctx.stroke();
      ctx.restore();
    }

    ctx.beginPath();
    const [startX, startY] = toXY(coords[0][0], coords[0][1], width, height);
    ctx.moveTo(startX, startY);
    for (let i = 1; i < coords.length; i++) {
      const [px, py] = toXY(coords[i][0], coords[i][1], width, height);
      ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();

    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  };

  // 2. ULTRA-THIN COORDINATE GRATICULES & REFERENCE LINES
  // Parallels (every 15 deg) - fine dotted lines
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
  ctx.lineWidth = 0.5;
  ctx.setLineDash([2, 5]);
  for (let lat = -75; lat <= 75; lat += 15) {
    const y = ((90 - lat) / 180) * height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Meridians (every 30 deg) - fine dotted lines
  for (let lon = -180; lon < 180; lon += 30) {
    const x = ((lon + 180) / 360) * width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }

  // Equator (0 deg) - thin, crisp dashed line
  const equatorY = (90 / 180) * height;
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.28)';
  ctx.lineWidth = 0.75;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(0, equatorY);
  ctx.lineTo(width, equatorY);
  ctx.stroke();

  // Tropic of Capricorn (-23.5 deg) - thin amber dashed line
  const capricornY = ((90 - (-23.5)) / 180) * height;
  ctx.strokeStyle = 'rgba(245, 158, 11, 0.35)';
  ctx.lineWidth = 0.75;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(0, capricornY);
  ctx.lineTo(width, capricornY);
  ctx.stroke();
  ctx.setLineDash([]);

  // 3. REALISTIC CONTINENTAL SHAPES & BIOMES (Refined silhouettes, thin coastlines)
  const biomeCoast = 'rgba(125, 211, 252, 0.65)';  // Ultra-thin crisp sky blue outline
  const islandCoast = 'rgba(147, 197, 253, 0.75)';

  const biomeNA = '#133a25';       // North America rich temperate forest
  const biomeSA = '#1a432b';       // South America Amazon & Pampas
  const biomeEU = '#183d28';       // Europe emerald green
  const biomeAF = '#2e2c1a';       // Africa savannah / Sahara gradient
  const biomeAS = '#173c29';       // Asia vast taiga & valleys
  const biomeIce = '#e2e8f0';      // Polar ice sheets

  // --------------------------------------------------------------------------
  // NORTH AMERICA (Accurately contoured Alaska, Hudson Bay, Baja, Florida, Central America)
  // --------------------------------------------------------------------------
  drawPolygon([
    // Alaska North & West
    [-168.0, 65.6], [-166.0, 64.5], [-162.0, 63.5], [-165.0, 61.5], [-162.0, 58.5],
    [-160.0, 56.0], [-154.0, 57.5], [-150.0, 59.5], [-144.0, 60.0], [-136.0, 58.0],
    // Canada Pacific Coast
    [-130.5, 54.5], [-127.5, 51.0], [-124.0, 48.5],
    // US West Coast
    [-124.2, 43.0], [-123.5, 38.5], [-122.4, 37.8], [-120.5, 34.5], [-117.2, 32.5],
    // Mexico West Coast (mainland side of Gulf of California)
    [-114.5, 31.5], [-112.0, 29.0], [-109.0, 26.0], [-105.5, 21.5], [-104.0, 19.0],
    [-100.0, 16.8], [-95.0, 16.0], [-92.0, 14.8],
    // Central America Slender Isthmus
    [-89.0, 13.5], [-86.0, 12.0], [-84.5, 10.0], [-83.0, 8.5], [-80.0, 7.5],
    [-77.5, 7.5], // Panama border to Colombia
    // Central America Caribbean Coast
    [-79.5, 9.2], [-82.5, 9.5], [-83.5, 11.0], [-84.0, 14.5], [-86.0, 16.0],
    [-88.5, 16.0], [-88.3, 18.0],
    // Yucatan Peninsula
    [-87.0, 21.5], [-90.0, 21.5], [-90.5, 19.5],
    // Gulf of Mexico Coast
    [-93.0, 18.5], [-96.0, 19.5], [-97.5, 23.0], [-97.5, 26.0], [-95.0, 29.0],
    [-91.0, 29.5], [-89.2, 29.0], [-87.5, 30.3], [-84.0, 30.0],
    // Florida Peninsula (Slender)
    [-82.5, 27.5], [-81.0, 25.0], [-80.1, 26.0], [-80.5, 28.5], [-81.5, 30.5],
    // US East Coast
    [-79.5, 33.0], [-76.0, 35.0], [-75.5, 38.0], [-74.0, 40.5], [-71.0, 41.5],
    [-70.0, 42.0], [-67.0, 44.5],
    // Canada Atlantic Coast & Gulf of St. Lawrence
    [-64.0, 45.0], [-61.0, 46.0], [-64.5, 48.0], [-68.0, 49.0], [-60.0, 52.0],
    [-56.0, 53.0], [-60.0, 56.5], [-64.0, 60.0],
    // Ungava Bay & Hudson Bay (deep indentation)
    [-69.5, 59.0], [-70.0, 62.0], [-77.0, 58.0], [-79.5, 51.5], [-82.0, 55.0],
    [-88.0, 56.0], [-94.0, 59.0], [-91.0, 63.0], [-83.0, 65.0], [-77.0, 64.0],
    [-70.0, 63.0],
    // Canadian Arctic Mainland Coast to Alaska
    [-83.0, 67.5], [-95.0, 69.5], [-105.0, 68.0], [-115.0, 68.5], [-125.0, 70.0],
    [-135.0, 69.5], [-145.0, 70.0], [-156.5, 71.3], [-165.0, 69.0], [-168.0, 65.6]
  ], biomeNA, biomeCoast, 0.75, true);

  // Baja California (Slender peninsula matching the map)
  drawPolygon([
    [-117.0, 32.5], [-115.0, 30.0], [-112.5, 26.5], [-109.8, 22.8],
    [-110.5, 24.2], [-112.5, 27.5], [-114.5, 31.0], [-117.0, 32.5]
  ], '#2c351c', biomeCoast, 0.75);

  // Vancouver Island
  drawPolygon([
    [-128.0, 50.5], [-125.5, 49.5], [-123.5, 48.4], [-126.0, 49.5], [-128.0, 50.5]
  ], biomeNA, islandCoast, 0.65);

  // Canadian Arctic Archipelago: Baffin Island
  drawPolygon([
    [-75.0, 64.0], [-65.0, 62.5], [-63.0, 66.0], [-68.0, 71.0], [-75.0, 73.5],
    [-82.0, 73.0], [-85.0, 70.0], [-79.0, 68.0], [-75.0, 64.0]
  ], '#94a3b8', islandCoast, 0.65);

  // Victoria Island
  drawPolygon([
    [-117.0, 71.0], [-110.0, 69.0], [-102.0, 69.5], [-104.0, 72.5], [-112.0, 73.0], [-117.0, 71.0]
  ], '#94a3b8', islandCoast, 0.65);

  // Ellesmere Island
  drawPolygon([
    [-85.0, 76.5], [-75.0, 77.0], [-65.0, 81.0], [-72.0, 83.0], [-86.0, 82.0], [-85.0, 76.5]
  ], biomeIce, islandCoast, 0.65);

  // Newfoundland
  drawPolygon([
    [-59.0, 50.5], [-53.5, 48.0], [-53.0, 46.8], [-56.0, 47.0], [-59.2, 47.8], [-59.0, 50.5]
  ], biomeNA, islandCoast, 0.65);

  // Greenland (Slender triangular ice sheet with Cape Farewell)
  drawPolygon([
    [-44.0, 59.8], [-36.0, 65.0], [-22.0, 70.5], [-18.0, 77.0], [-20.0, 81.5],
    [-32.0, 83.6], [-48.0, 82.5], [-65.0, 78.0], [-58.0, 73.0], [-52.0, 68.0],
    [-50.0, 62.0], [-44.0, 59.8]
  ], '#dbeafe', 'rgba(186, 230, 253, 0.75)', 0.75);

  // Caribbean: Cuba, Hispaniola, Puerto Rico, Jamaica
  drawPolygon([[-84.8, 22.0], [-80.0, 21.5], [-75.0, 20.2], [-74.2, 20.5], [-78.5, 23.0], [-84.8, 22.0]], '#12482e', islandCoast, 0.65);
  drawPolygon([[-74.4, 19.8], [-68.5, 18.5], [-69.0, 19.8], [-72.5, 20.0], [-74.4, 19.8]], '#12482e', islandCoast, 0.65);
  drawPolygon([[-67.2, 18.5], [-65.6, 18.4], [-65.6, 18.0], [-67.2, 18.1], [-67.2, 18.5]], '#12482e', islandCoast, 0.65);
  drawPolygon([[-78.3, 18.3], [-76.3, 17.9], [-76.4, 18.2], [-78.3, 18.5], [-78.3, 18.3]], '#12482e', islandCoast, 0.65);

  // --------------------------------------------------------------------------
  // SOUTH AMERICA (Slender west coast, Brazil bulge, tapered Patagonia)
  // --------------------------------------------------------------------------
  drawPolygon([
    // Northwest Colombia
    [-77.5, 7.5], [-75.0, 10.5], [-71.5, 12.2], [-71.0, 11.0], [-68.0, 10.8],
    [-62.0, 10.5], [-60.5, 8.5],
    // The Guianas
    [-57.0, 6.0], [-52.0, 4.5],
    // Brazil North & Amazon Mouth
    [-50.0, 1.0], [-48.0, -0.5], [-44.0, -2.5], [-38.5, -3.8],
    // Eastern Bulge of Brazil (Cabo de São Roque / Recife)
    [-35.0, -5.5], [-34.8, -7.5], [-35.5, -9.5], [-37.5, -12.0], [-38.8, -15.5],
    // Southeast Brazil
    [-40.5, -20.0], [-42.0, -23.0], [-44.5, -23.5], [-48.0, -25.5], [-49.0, -28.0],
    [-52.0, -32.0],
    // Uruguay & Rio de la Plata
    [-53.5, -34.0], [-56.5, -35.0], [-58.5, -34.5],
    // Argentina / Patagonia (Slender, graceful taper)
    [-57.5, -38.0], [-62.0, -39.0], [-64.0, -42.5], [-66.0, -45.0], [-67.5, -47.5],
    [-69.5, -51.5], [-68.5, -53.5], [-66.0, -54.5],
    // Tierra del Fuego & Cape Horn tip
    [-67.0, -55.8], [-70.0, -54.5], [-74.0, -52.5],
    // Chile West Coast (Slender)
    [-74.5, -47.0], [-73.5, -42.0], [-72.0, -37.0], [-71.5, -32.0], [-70.5, -25.0],
    [-70.3, -19.0],
    // Peru Coast
    [-75.0, -15.0], [-77.5, -12.0], [-80.0, -7.0], [-81.3, -4.7], [-80.5, -2.5],
    // Ecuador & Colombia Pacific
    [-79.5, 1.0], [-77.2, 4.0], [-77.5, 7.5]
  ], biomeSA, biomeCoast, 0.75, true);

  // Falkland Islands
  drawPolygon([
    [-60.5, -51.5], [-58.0, -51.5], [-58.2, -52.5], [-60.5, -52.4], [-60.5, -51.5]
  ], '#1e382b', islandCoast, 0.65);

  // --------------------------------------------------------------------------
  // EUROPE (Crisp Iberia, France, Italy boot, Scandinavia, British Isles)
  // --------------------------------------------------------------------------
  drawPolygon([
    // Gibraltar & Iberian Peninsula
    [-5.6, 36.0], [-9.0, 37.0], [-9.5, 38.8], [-8.8, 41.5], [-9.2, 43.0],
    [-4.0, 43.5], [-1.8, 43.4],
    // France & Low Countries
    [-1.2, 46.0], [-4.5, 48.4], [-1.6, 49.6], [1.8, 50.9], [4.0, 51.5],
    [7.0, 53.5], [8.5, 54.0],
    // Jutland / Denmark
    [8.5, 55.5], [10.5, 57.7], [10.5, 55.5],
    // Baltic Sea South Coast (Germany, Poland, Baltics)
    [12.0, 54.0], [18.5, 54.5], [21.0, 55.5], [24.0, 57.0], [24.8, 59.5],
    // St. Petersburg & Kola Russia
    [30.0, 60.0], [33.0, 65.0], [40.0, 67.5], [35.0, 69.0], [30.0, 70.0],
    // Northern Scandinavia / Norway
    [26.0, 71.2], [18.0, 69.5], [14.0, 67.5], [10.0, 63.5], [5.2, 61.5],
    [5.0, 59.0], [8.0, 58.0], [11.0, 59.5],
    // Sweden Baltic Coast
    [13.0, 55.5], [17.5, 59.0], [21.0, 64.0], [24.0, 65.8], [25.0, 62.0],
    [28.0, 60.5],
    // Eastern European line down to Black Sea
    [30.0, 55.0], [30.5, 46.5],
    // Black Sea Coast
    [28.5, 44.0], [28.0, 42.0], [29.0, 41.0],
    // Greece & Aegean
    [26.0, 40.5], [23.5, 38.0], [22.0, 36.5], [21.0, 38.5], [19.5, 40.5],
    // Adriatic East Coast
    [18.0, 42.5], [14.0, 45.5], [12.5, 45.5],
    // Italy (Boot Silhouette with heel & toe)
    [15.5, 41.5], [18.5, 40.2], [16.5, 39.5], [16.0, 38.0], [15.5, 38.2],
    [14.2, 40.8], [12.2, 41.8], [9.0, 44.4],
    // Mediterranean France & Spain
    [5.5, 43.3], [3.0, 42.5], [0.5, 40.5], [-2.0, 37.0], [-5.6, 36.0]
  ], biomeEU, biomeCoast, 0.75, true);

  // Crimea
  drawPolygon([[33.5, 45.8], [36.5, 45.2], [35.5, 44.4], [33.5, 44.5], [33.5, 45.8]], biomeEU, biomeCoast, 0.65);

  // British Isles: Great Britain (Slender realistic coastline)
  drawPolygon([
    [-5.6, 50.0], [-3.0, 50.5], [1.3, 51.1], [1.7, 52.5], [0.2, 53.5],
    [-0.2, 54.5], [-2.0, 56.5], [-2.0, 58.5], [-4.0, 58.6], [-5.5, 57.0],
    [-4.8, 55.5], [-3.5, 54.5], [-4.5, 53.2], [-5.2, 51.8], [-5.6, 50.0]
  ], '#155234', '#38bdf8', 0.85, true);

  // British Isles: Ireland
  drawPolygon([
    [-9.8, 51.5], [-8.0, 51.5], [-6.0, 52.2], [-6.0, 53.5], [-5.8, 55.0],
    [-7.5, 55.3], [-9.8, 54.2], [-9.8, 51.5]
  ], '#156037', '#34d399', 0.85, true);

  // Iceland
  drawPolygon([
    [-24.0, 63.8], [-18.5, 63.5], [-13.5, 65.0], [-15.0, 66.5], [-22.5, 66.5], [-24.0, 63.8]
  ], '#c7d2fe', islandCoast, 0.7);

  // Mediterranean Islands (Sicily, Sardinia, Corsica, Crete, Cyprus)
  drawPolygon([[12.5, 37.8], [15.5, 38.2], [15.2, 36.6], [12.5, 37.8]], '#1e482c', islandCoast, 0.65);
  drawPolygon([[8.5, 39.0], [9.5, 39.0], [9.5, 41.2], [8.5, 41.2], [8.5, 39.0]], '#1e482c', islandCoast, 0.65);
  drawPolygon([[8.7, 41.5], [9.5, 41.5], [9.4, 43.0], [8.7, 43.0], [8.7, 41.5]], '#1e482c', islandCoast, 0.65);
  drawPolygon([[23.5, 35.5], [26.2, 35.2], [26.0, 35.0], [23.5, 35.5]], '#1e482c', islandCoast, 0.65);
  drawPolygon([[32.2, 35.0], [34.5, 35.5], [34.0, 34.8], [32.2, 35.0]], '#1e482c', islandCoast, 0.65);

  // --------------------------------------------------------------------------
  // AFRICA (West bulge, Gulf of Guinea indent, Horn of Africa, Cape tip)
  // --------------------------------------------------------------------------
  drawPolygon([
    // North Coast / Mediterranean
    [-5.8, 35.8], [3.0, 36.8], [10.5, 37.0], [11.0, 34.0], [15.0, 32.5],
    [19.0, 31.0], [24.0, 32.5], [30.0, 31.5], [32.5, 31.2],
    // Suez & Red Sea Coast
    [33.0, 28.0], [36.5, 22.5], [38.5, 17.0], [43.0, 12.5],
    // Gulf of Aden & Horn of Africa (Somalia)
    [45.0, 11.0], [51.4, 11.8], [51.4, 10.0], [48.0, 6.0], [44.0, 1.0],
    // East Africa Coast
    [40.0, -4.0], [39.0, -8.0], [40.5, -11.0], [40.5, -15.0], [35.0, -20.0],
    [35.5, -24.0], [32.5, -26.5], [31.0, -30.0],
    // South Africa & Cape of Good Hope
    [26.0, -33.5], [20.0, -34.8], [18.4, -34.3], [18.0, -32.5],
    // Southwest Coast / Namibia / Angola
    [14.5, -26.0], [14.0, -22.0], [12.0, -15.0], [13.2, -9.0], [12.2, -6.0],
    // Gulf of Guinea (Carved indent)
    [9.5, -1.0], [9.5, 4.0], [6.0, 4.5], [3.5, 6.3], [-1.0, 5.2],
    [-7.5, 4.4], [-12.5, 7.5], [-13.5, 9.5],
    // West Africa Bulge & Dakar
    [-17.5, 14.7], [-16.5, 21.0], [-13.0, 27.5], [-9.5, 30.5], [-7.5, 33.5],
    [-5.8, 35.8]
  ], biomeAF, biomeCoast, 0.75, true);

  // Madagascar (Slender island)
  drawPolygon([
    [49.5, -12.2], [50.5, -15.5], [48.5, -22.0], [47.0, -25.5],
    [44.0, -25.0], [43.5, -21.0], [46.0, -16.0], [49.5, -12.2]
  ], '#254427', '#f59e0b', 0.85, true);

  // --------------------------------------------------------------------------
  // ASIA & MIDDLE EAST (Sinai, Arabia, India, Indochina, China, Korea, Japan)
  // --------------------------------------------------------------------------
  // Arabian Peninsula (Slender, bounded by Red Sea and Persian Gulf)
  drawPolygon([
    [35.0, 29.5], [38.0, 24.5], [42.5, 15.0], [45.0, 12.8], [52.0, 15.5],
    [59.5, 22.5], [58.5, 24.0], [56.4, 26.2], [55.0, 25.0], [51.5, 25.5],
    [48.0, 29.5], [47.5, 31.5], [40.0, 31.0], [35.0, 29.5]
  ], '#3b341f', biomeCoast, 0.75);

  // Eurasia Mainland (Taiga, Central Asia, Russia, China, Indochina)
  drawPolygon([
    // Black Sea / Caucasus / Caspian
    [30.0, 46.5], [36.0, 45.0], [40.0, 43.5], [47.0, 40.0], [51.0, 37.0],
    // Iran & Pakistan Makran Coast
    [56.5, 27.0], [62.0, 25.2], [67.0, 24.8],
    // Indian Subcontinent (Triangular peninsula)
    [69.0, 23.0], [70.5, 21.0], [72.8, 19.0], [74.5, 13.0], [77.5, 8.1],
    [80.0, 13.0], [83.5, 18.0], [88.0, 21.5], [91.5, 22.0],
    // Myanmar & Malay Peninsula (Slender strip)
    [94.0, 16.0], [98.5, 8.0], [103.8, 1.3], [102.0, 6.0], [100.5, 13.5],
    // Indochina & Vietnam (S-shape curve)
    [104.5, 10.5], [105.0, 8.5], [107.0, 10.5], [109.2, 12.0], [108.5, 16.0],
    [106.5, 20.5],
    // China Coastline (Pearl River, Hangzhou Bay, Shandong)
    [110.0, 20.5], [114.0, 22.5], [118.0, 24.5], [121.5, 31.5], [120.5, 36.0],
    [122.0, 37.5], [118.0, 39.0], [122.0, 39.5], [124.0, 39.8],
    // Korean Peninsula (Slender)
    [126.5, 37.5], [126.3, 34.5], [129.0, 35.1], [129.0, 38.0], [130.5, 42.0],
    // Russian Pacific Far East
    [132.0, 43.0], [139.0, 47.0], [141.0, 53.0], [146.0, 58.0], [155.0, 59.5],
    // Chukchi Peninsula & Bering Strait
    [170.0, 63.0], [178.0, 65.0], [-170.0, 66.0], [-175.0, 68.0],
    // Arctic Russian Coast (Siberian coastline)
    [170.0, 70.0], [150.0, 72.0], [130.0, 73.0], [104.3, 77.7], [80.0, 74.0],
    [60.0, 70.0], [45.0, 68.0], [30.0, 60.0]
  ], biomeAS, biomeCoast, 0.75, true);

  // Kamchatka Peninsula (Iconic volcanic finger pointing south)
  drawPolygon([
    [156.5, 51.0], [159.0, 53.5], [163.0, 57.0], [162.0, 60.0],
    [157.0, 57.0], [156.5, 51.0]
  ], '#153c2a', biomeCoast, 0.75);

  // Sakhalin Island
  drawPolygon([
    [142.0, 46.0], [144.0, 48.0], [143.5, 54.0], [142.0, 54.0], [142.0, 46.0]
  ], '#153c2a', islandCoast, 0.65);

  // Sri Lanka (Teardrop island)
  drawPolygon([
    [79.8, 9.8], [81.8, 8.5], [81.5, 6.0], [80.2, 6.0], [79.8, 8.0], [79.8, 9.8]
  ], '#125430', '#38bdf8', 0.85, true);

  // Japan (Honshu, Hokkaido, Kyushu, Shikoku)
  drawPolygon([
    // Honshu curved arc
    [131.0, 34.0], [135.0, 34.5], [139.5, 35.2], [141.5, 38.5], [141.5, 41.5],
    [140.0, 40.5], [136.5, 36.5], [132.5, 35.0], [131.0, 34.0]
  ], '#1c4832', '#a855f7', 0.85, true);
  // Hokkaido
  drawPolygon([
    [140.5, 41.8], [145.0, 43.0], [145.2, 45.0], [141.5, 45.5], [141.0, 43.0], [140.5, 41.8]
  ], '#1c4832', '#a855f7', 0.85, true);
  // Kyushu
  drawPolygon([
    [129.8, 31.5], [131.8, 31.5], [132.0, 33.8], [130.0, 33.5], [129.8, 31.5]
  ], '#1c4832', '#a855f7', 0.85, true);

  // Taiwan
  drawPolygon([[120.0, 22.0], [122.0, 24.5], [121.5, 25.3], [120.0, 23.0], [120.0, 22.0]], '#125232', '#38bdf8', 0.85, true);

  // Hainan Island
  drawPolygon([[108.5, 19.0], [110.5, 20.0], [110.8, 18.5], [109.0, 18.2], [108.5, 19.0]], '#125232', islandCoast, 0.65);

  // --------------------------------------------------------------------------
  // SOUTHEAST ASIA & INDONESIAN ARCHIPELAGO (Realistic island contours)
  // --------------------------------------------------------------------------
  // Sumatra (Slanted NW-SE)
  drawPolygon([
    [95.3, 5.5], [99.0, 2.0], [105.0, -5.8], [106.0, -5.0], [102.0, -1.0], [97.0, 3.0], [95.3, 5.5]
  ], '#11482b', islandCoast, 0.75, true);

  // Java
  drawPolygon([
    [105.5, -6.0], [114.5, -8.5], [114.2, -7.5], [108.0, -6.5], [105.5, -6.0]
  ], '#11482b', islandCoast, 0.75, true);

  // Borneo
  drawPolygon([
    [109.0, 1.5], [117.0, 4.5], [118.8, 2.0], [117.0, -3.5], [112.0, -3.5], [109.0, -2.0], [109.0, 1.5]
  ], '#11482b', islandCoast, 0.75, true);

  // Sulawesi (Characteristic slender 4-armed K-shape)
  drawPolygon([
    [119.5, 0.5], [125.0, 1.5], [123.5, -0.5], [122.0, -3.5], [120.5, -5.0], [119.5, -2.0], [119.5, 0.5]
  ], '#11482b', islandCoast, 0.75, true);

  // Philippines (Luzon & Mindanao)
  drawPolygon([
    [120.0, 18.5], [122.5, 18.0], [124.0, 14.0], [121.0, 13.5], [119.8, 16.0], [120.0, 18.5]
  ], '#11482b', '#ec4899', 0.8, true);
  drawPolygon([
    [122.0, 7.0], [126.5, 8.0], [126.0, 6.0], [124.5, 5.5], [122.0, 7.0]
  ], '#11482b', '#ec4899', 0.8, true);

  // Papua New Guinea & West Papua
  drawPolygon([
    [131.0, -1.0], [141.0, -2.5], [150.5, -10.5], [148.0, -10.0], [143.0, -7.5],
    [141.0, -9.0], [138.0, -5.0], [131.0, -3.0], [131.0, -1.0]
  ], '#11482b', '#38bdf8', 0.8, true);

  // --------------------------------------------------------------------------
  // AUSTRALIA (Detailed Gulf of Carpentaria, Cape York, Bight, thin borders)
  // --------------------------------------------------------------------------
  const australiaMainlandCoords: [number, number][] = [
    [142.5, -10.7],  // Cape York Tip
    [144.0, -14.3],  // Princess Charlotte Bay
    [145.8, -16.9],  // Cairns (Great Barrier Reef)
    [146.8, -19.2],  // Townsville
    [149.0, -20.5],  // Whitsundays
    [150.5, -23.4],  // Rockhampton
    [153.0, -25.2],  // Fraser Island / K'gari
    [153.2, -27.5],  // Brisbane / Moreton Bay
    [153.6, -28.5],  // Cape Byron
    [152.9, -31.4],  // Port Macquarie
    [151.8, -32.9],  // Newcastle
    [151.2, -33.9],  // Sydney Harbour
    [150.0, -36.5],  // Batemans Bay
    [149.9, -37.5],  // Cape Howe
    [148.0, -37.9],  // Gippsland
    [146.4, -39.0],  // Wilsons Promontory (southern tip)
    [145.0, -37.9],  // Melbourne / Port Phillip Bay
    [143.5, -38.8],  // Cape Otway
    [142.0, -38.4],  // Warrnambool
    [140.7, -37.9],  // Mount Gambier
    [139.0, -35.7],  // Fleurieu Peninsula
    [138.5, -34.9],  // Adelaide / Gulf St Vincent
    [137.5, -34.0],  // Yorke Peninsula
    [136.0, -34.7],  // Spencer Gulf / Eyre Peninsula
    [133.5, -32.2],  // Ceduna
    [129.0, -31.7],  // Great Australian Bight Head
    [124.0, -33.0],  // Esperance
    [118.0, -35.0],  // Albany
    [115.0, -34.3],  // Cape Leeuwin
    [115.7, -32.0],  // Perth / Fremantle
    [114.6, -28.7],  // Geraldton
    [113.5, -25.5],  // Shark Bay / Steep Point
    [114.1, -21.8],  // North West Cape / Ningaloo
    [117.0, -20.6],  // Dampier / Pilbara
    [118.6, -20.3],  // Port Hedland
    [122.2, -18.0],  // Broome / Kimberley
    [123.5, -16.5],  // King Sound
    [126.0, -14.0],  // Kimberley Plateau
    [128.3, -15.0],  // Cambridge Gulf
    [130.8, -12.4],  // Darwin / Beagle Gulf
    [132.5, -11.2],  // Cobourg Peninsula
    [136.8, -12.2],  // Cape Arnhem
    [136.0, -14.5],  // Gulf of Carpentaria West Coast
    [138.5, -17.0],  // Southern Gulf indent
    [141.2, -15.0],  // Karumba
    [142.5, -10.7]   // Back to Cape York
  ];

  const tasmaniaCoords: [number, number][] = [
    [146.8, -40.8], [148.3, -41.2], [148.2, -42.2], [147.9, -43.0],
    [147.3, -42.9], [146.9, -43.6], [145.2, -42.2], [144.7, -40.7], [146.8, -40.8]
  ];

  const kangarooIslandCoords: [number, number][] = [
    [136.6, -35.8], [137.9, -35.7], [138.1, -36.0], [136.8, -36.0], [136.6, -35.8]
  ];

  // Australia Gradient (Tropical Lush North, Ochre Red Centre, Temperate South)
  const [auCenterMinX, auCenterMinY] = toXY(113, -10, width, height);
  const [auCenterMaxX, auCenterMaxY] = toXY(154, -44, width, height);
  const auGrad = ctx.createLinearGradient(auCenterMinX, auCenterMinY, auCenterMaxX, auCenterMaxY);
  auGrad.addColorStop(0, '#154a31');    // Tropical North
  auGrad.addColorStop(0.35, '#35291a'); // Savannah
  auGrad.addColorStop(0.55, '#523214'); // Red Outback Heart
  auGrad.addColorStop(0.85, '#1b482e'); // Temperate South
  auGrad.addColorStop(1, '#0e3a24');

  // Draw Australia with ultra-thin, razor-sharp cyan outline (no thick blurs)
  drawPolygon(australiaMainlandCoords, auGrad, '#38bdf8', 0.95, true);
  drawPolygon(tasmaniaCoords, '#154a2e', '#38bdf8', 0.85, true);
  drawPolygon(kangarooIslandCoords, '#154a2e', '#38bdf8', 0.75);

  // Thin Australian State Borders (delicate 0.5px dashed line)
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.lineWidth = 0.5;
  ctx.setLineDash([3, 2.5]);

  // WA / SA & NT border (129 deg E)
  const [waTopX, waTopY] = toXY(129, -15, width, height);
  const [waBotX, waBotY] = toXY(129, -31.7, width, height);
  ctx.beginPath();
  ctx.moveTo(waTopX, waTopY);
  ctx.lineTo(waBotX, waBotY);
  ctx.stroke();

  // NT / SA border (-26 deg S)
  const [ntSaLX, ntSaLY] = toXY(129, -26, width, height);
  const [ntSaRX, ntSaRY] = toXY(138, -26, width, height);
  ctx.beginPath();
  ctx.moveTo(ntSaLX, ntSaLY);
  ctx.lineTo(ntSaRX, ntSaRY);
  ctx.stroke();

  // NT / QLD border (138 deg E)
  const [ntQldTX, ntQldTY] = toXY(138, -17, width, height);
  const [ntQldBX, ntQldBY] = toXY(138, -26, width, height);
  ctx.beginPath();
  ctx.moveTo(ntQldTX, ntQldTY);
  ctx.lineTo(ntQldBX, ntQldBY);
  ctx.stroke();

  // QLD / NSW border (-29 deg S)
  const [qldNswLX, qldNswLY] = toXY(141, -29, width, height);
  const [qldNswRX, qldNswRY] = toXY(153.5, -28.5, width, height);
  ctx.beginPath();
  ctx.moveTo(qldNswLX, qldNswLY);
  ctx.lineTo(qldNswRX, qldNswRY);
  ctx.stroke();

  // NSW / VIC border
  const [vicNswLX, vicNswLY] = toXY(141, -34, width, height);
  const [vicNswAlbX, vicNswAlbY] = toXY(147, -36, width, height);
  const [vicNswRX, vicNswRY] = toXY(149.9, -37.5, width, height);
  ctx.beginPath();
  ctx.moveTo(vicNswLX, vicNswLY);
  ctx.lineTo(vicNswAlbX, vicNswAlbY);
  ctx.lineTo(vicNswRX, vicNswRY);
  ctx.stroke();

  // SA / VIC & NSW border (141 deg E)
  const [saVicTX, saVicTY] = toXY(141, -26, width, height);
  const [saVicBX, saVicBY] = toXY(141, -38, width, height);
  ctx.beginPath();
  ctx.moveTo(saVicTX, saVicTY);
  ctx.lineTo(saVicBX, saVicBY);
  ctx.stroke();
  ctx.setLineDash([]);

  // --------------------------------------------------------------------------
  // NEW ZEALAND (Slender North & South Islands, emerald jade)
  // --------------------------------------------------------------------------
  const nzNorthIslandCoords: [number, number][] = [
    [172.7, -34.4], [174.1, -35.3], [174.8, -36.8], [175.5, -36.6],
    [176.2, -37.7], [178.5, -37.5], [178.0, -38.7], [177.0, -39.5],
    [176.0, -41.3], [174.8, -41.3], [175.0, -40.5], [174.0, -39.0],
    [174.7, -37.9], [174.2, -36.5], [173.1, -35.2], [172.7, -34.4]
  ];

  const nzSouthIslandCoords: [number, number][] = [
    [172.7, -40.5], [173.1, -41.0], [174.3, -41.2], [173.7, -42.4],
    [173.1, -43.5], [172.9, -43.8], [171.2, -44.4], [170.5, -45.9],
    [169.0, -46.6], [168.3, -46.4], [166.5, -45.9], [166.8, -45.3],
    [167.8, -44.6], [169.3, -43.7], [170.1, -43.3], [171.2, -42.4],
    [171.6, -41.7], [172.1, -40.8], [172.7, -40.5]
  ];

  const stewartIslandCoords: [number, number][] = [
    [167.8, -46.8], [168.3, -46.7], [168.2, -47.2], [167.7, -47.1], [167.8, -46.8]
  ];

  const nzGrad = ctx.createLinearGradient(
    toXY(166, -34, width, height)[0], toXY(166, -34, width, height)[1],
    toXY(178, -47, width, height)[0], toXY(178, -47, width, height)[1]
  );
  nzGrad.addColorStop(0, '#065f46');
  nzGrad.addColorStop(0.5, '#059669');
  nzGrad.addColorStop(1, '#10b981');

  drawPolygon(nzNorthIslandCoords, nzGrad, '#34d399', 0.9, true);
  drawPolygon(nzSouthIslandCoords, nzGrad, '#34d399', 0.9, true);
  drawPolygon(stewartIslandCoords, nzGrad, '#34d399', 0.75);

  // --------------------------------------------------------------------------
  // ANTARCTICA (Realistic Southern Ice Sheet with Antarctic Peninsula)
  // --------------------------------------------------------------------------
  drawPolygon([
    [-180.0, -72.0], [-135.0, -74.0], [-110.0, -73.0], [-80.0, -73.0],
    // Slender Antarctic Peninsula pointing up toward South America
    [-65.0, -70.0], [-60.0, -64.0], [-57.0, -63.2], [-61.0, -66.0], [-64.0, -73.0],
    [-40.0, -75.0], [-20.0, -72.0], [0.0, -69.0], [30.0, -68.0], [60.0, -67.0],
    [90.0, -66.0], [120.0, -66.5], [140.0, -67.5], [160.0, -70.0],
    // Ross Sea indent
    [170.0, -77.0], [-175.0, -78.0], [-160.0, -76.0], [-180.0, -72.0],
    [-180.0, -90.0], [180.0, -90.0]
  ], '#f1f5f9', 'rgba(186, 230, 253, 0.65)', 0.75);

  // 4. REALISTIC NIGHT METROPOLIS LIGHTS (Warm golden micro-stars)
  const MAJOR_METRO_LIGHTS: [number, number, number][] = [
    // Europe
    [-0.12, 51.5, 2.5], [-6.26, 53.3, 1.8], [2.35, 48.8, 2.2], [13.4, 52.5, 2.0],
    [8.68, 50.1, 1.9], [4.9, 52.3, 2.0], [-3.7, 40.4, 1.9], [12.5, 41.9, 2.0],
    [9.19, 45.4, 2.0], [18.0, 59.3, 1.7], [23.7, 37.9, 1.8], [21.0, 52.2, 1.8],
    // Middle East
    [55.27, 25.2, 2.6], [54.37, 24.4, 2.0], [51.53, 25.2, 2.0], [46.67, 24.7, 2.0],
    [28.97, 41.0, 2.3], [34.78, 32.0, 1.8],
    // Asia
    [77.2, 28.6, 2.6], [72.87, 19.0, 2.6], [77.59, 12.9, 2.4], [78.48, 17.3, 2.2],
    [80.27, 13.0, 2.2], [79.86, 6.9, 1.8], [90.41, 23.8, 2.0], [67.0, 24.8, 2.0],
    [100.5, 13.7, 2.2], [103.8, 1.35, 2.8], [101.6, 3.13, 2.2], [106.8, -6.2, 2.5],
    [120.9, 14.6, 2.5], [106.6, 10.8, 2.2], [116.4, 39.9, 2.7], [121.4, 31.2, 2.7],
    [114.0, 22.5, 2.7], [114.1, 22.3, 2.7], [121.5, 25.0, 2.3], [126.9, 37.5, 2.7],
    [139.6, 35.6, 2.9], [135.5, 34.6, 2.5],
    // North America
    [-74.0, 40.7, 2.8], [-118.2, 34.0, 2.7], [-122.4, 37.7, 2.7], [-87.6, 41.8, 2.5],
    [-122.3, 47.6, 2.3], [-71.0, 42.3, 2.2], [-97.7, 30.2, 2.2], [-80.1, 25.7, 2.3],
    [-79.3, 43.6, 2.4], [-123.1, 49.2, 2.3], [-73.5, 45.5, 2.2], [-99.1, 19.4, 2.5],
    // South America
    [-46.6, -23.5, 2.6], [-43.1, -22.9, 2.3], [-58.3, -34.6, 2.3], [-70.6, -33.4, 2.0],
    [-74.0, 4.7, 2.0], [-77.0, -12.0, 2.0],
    // Africa
    [28.0, -26.2, 2.3], [18.4, -33.9, 2.0], [36.8, -1.28, 2.0], [31.2, 30.0, 2.4],
    [3.37, 6.52, 2.3], [-7.5, 33.5, 1.9],
    // Australia & New Zealand
    [144.96, -37.8, 2.9], // Melbourne Anchor
    [151.2, -33.86, 2.7], // Sydney
    [153.0, -27.46, 2.4], // Brisbane
    [115.86, -31.95, 2.4], // Perth
    [138.6, -34.92, 2.2], // Adelaide
    [149.1, -35.28, 1.9], // Canberra
    [147.3, -42.88, 1.8], // Hobart
    [130.8, -12.46, 1.8], // Darwin
    [174.76, -36.84, 2.6], // Auckland
    [174.77, -41.28, 2.2], // Wellington
    [172.63, -43.53, 2.2]  // Christchurch
  ];

  MAJOR_METRO_LIGHTS.forEach(([lon, lat, rad]) => {
    const [lx, ly] = toXY(lon, lat, width, height);
    const lightGlow = ctx.createRadialGradient(lx, ly, 0, lx, ly, rad * 2);
    lightGlow.addColorStop(0, 'rgba(254, 240, 138, 0.9)');
    lightGlow.addColorStop(0.4, 'rgba(251, 191, 36, 0.45)');
    lightGlow.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = lightGlow;
    ctx.beginPath();
    ctx.arc(lx, ly, rad * 2, 0, Math.PI * 2);
    ctx.fill();
  });

  return canvas;
}

/**
 * Atmospheric Cloud Generator.
 * Light, semi-transparent drifting clouds that never obscure the slender continental silhouettes.
 */
export function generateCloudsTexture(): HTMLCanvasElement {
  const width = 2048;
  const height = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, width, height);

  const drawCloudPuff = (cx: number, cy: number, rx: number, ry: number, opacity = 0.2) => {
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(rx, ry));
    grad.addColorStop(0, `rgba(255, 255, 255, ${opacity})`);
    grad.addColorStop(0.5, `rgba(240, 249, 255, ${opacity * 0.5})`);
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  };

  // Subtle tropical convergence band near Equator
  for (let x = 0; x < width; x += 75) {
    const cy = height * 0.48 + Math.sin(x * 0.015) * 40;
    drawCloudPuff(x, cy, 65, 22, 0.22);
  }

  // Temperate storm clusters
  const spiralClusters = [
    { x: width * 0.22, y: height * 0.28, r: 95 },
    { x: width * 0.45, y: height * 0.24, r: 90 },
    { x: width * 0.85, y: height * 0.26, r: 100 },
    { x: width * 0.32, y: height * 0.72, r: 95 },
    { x: width * 0.62, y: height * 0.75, r: 105 },
    { x: width * 0.92, y: height * 0.70, r: 95 }
  ];

  spiralClusters.forEach(c => {
    for (let i = 0; i < 5; i++) {
      const angle = (i / 5) * Math.PI * 2;
      const dist = 24 + i * 12;
      const px = c.x + Math.cos(angle) * dist;
      const py = c.y + Math.sin(angle) * dist * 0.5;
      drawCloudPuff(px, py, c.r * 0.5, c.r * 0.28, 0.2);
    }
  });

  return canvas;
}


export const graph = {
  "ISBT Dehradun": [
    { to: "Subhash Nagar", distance: 3, time: 7 },
    { to: "Railway Station", distance: 4, time: 10 },
    { to: "Patel Nagar", distance: 5, time: 12 }
  ],

  "Railway Station": [
    { to: "ISBT Dehradun", distance: 4, time: 10 },
    { to: "Clock Tower", distance: 2, time: 5 },
    { to: "Laxman Chowk", distance: 1, time: 3 },
    { to: "Patel Nagar", distance: 2, time: 5 }
  ],

  "Clock Tower": [
    { to: "Railway Station", distance: 2, time: 5 },
    { to: "Paltan Bazaar", distance: 0.5, time: 2 },
    { to: "Gandhi Park", distance: 0.3, time: 1 },
    { to: "Rajpur Road", distance: 4, time: 12 }
  ],

  "Paltan Bazaar": [
    { to: "Clock Tower", distance: 0.5, time: 2 },
    { to: "EC Road", distance: 1, time: 3 }
  ],

  "Araghar Chowk": [
    { to: "Haridwar Bypass", distance: 3, time: 7 },
    { to: "Ring Road", distance: 2, time: 5 },
    { to: "Turner Road", distance: 2, time: 5 }
  ],

  "Ballupur Chowk": [
    { to: "Vasant Vihar", distance: 2, time: 5 },
    { to: "Kaonli", distance: 3, time: 7 },
    { to: "Bhimtal Chowk", distance: 2, time: 5 }
  ],

  "Kargi Chowk": [
    { to: "Subhash Nagar", distance: 2, time: 5 },
    { to: "Majra", distance: 1, time: 3 },
    { to: "Haridwar Bypass", distance: 2, time: 4 }
  ],

  "Patel Nagar": [
    { to: "ISBT Dehradun", distance: 5, time: 12 },
    { to: "Railway Station", distance: 2, time: 5 },
    { to: "Turner Road", distance: 2, time: 5 }
  ],

  "Ghantaghar": [
    { to: "Clock Tower", distance: 0.1, time: 1 },
    { to: "EC Road", distance: 1, time: 3 }
  ],

  "EC Road": [
    { to: "Clock Tower", distance: 1, time: 3 },
    { to: "Paltan Bazaar", distance: 1, time: 3 },
    { to: "Doonga House", distance: 1, time: 3 },
    { to: "Rajpur Road", distance: 3, time: 8 }
  ],

  "Rajpur Road": [
    { to: "EC Road", distance: 3, time: 8 },
    { to: "Clock Tower", distance: 4, time: 12 },
    { to: "Jakhan", distance: 2, time: 5 },
    { to: "Pacific Mall", distance: 3, time: 7 }
  ],

  "Jakhan": [
    { to: "Rajpur Road", distance: 2, time: 5 },
    { to: "Pacific Mall", distance: 2, time: 5 },
    { to: "Saharastradhara Crossing", distance: 3, time: 7 }
  ],

  "Pacific Mall": [
    { to: "Jakhan", distance: 2, time: 5 },
    { to: "Rajpur Road", distance: 3, time: 7 },
    { to: "IT Park", distance: 2, time: 5 }
  ],

  "Saharastradhara Crossing": [
    { to: "Jakhan", distance: 3, time: 7 },
    { to: "Sahastradhara", distance: 4, time: 10 },
    { to: "Mussoorie Road", distance: 2, time: 5 }
  ],

  "Sahastradhara": [
    { to: "Saharastradhara Crossing", distance: 4, time: 10 },
    { to: "Rajpur", distance: 5, time: 12 }
  ],

  "Mussoorie Road": [
    { to: "Saharastradhara Crossing", distance: 2, time: 5 },
    { to: "Rajpur", distance: 3, time: 8 },
    { to: "Garhi Cantt", distance: 4, time: 10 }
  ],

  "Premnagar": [
    { to: "Doon University", distance: 3, time: 7 },
    { to: "Clement Town", distance: 4, time: 10 },
    { to: "Subhash Nagar", distance: 5, time: 12 }
  ],

  "Garhi Cantt": [
    { to: "Mussoorie Road", distance: 4, time: 10 },
    { to: "Rajpur", distance: 3, time: 8 },
    { to: "Vasant Vihar", distance: 3, time: 7 }
  ],

  "Doonga House": [
    { to: "EC Road", distance: 1, time: 3 },
    { to: "Bhimtal Chowk", distance: 2, time: 5 }
  ],

  "Kedarpuram": [
    { to: "Majra", distance: 2, time: 5 },
    { to: "Ring Road", distance: 1, time: 3 },
    { to: "Nepali Farm", distance: 2, time: 5 }
  ],

  "Laxman Chowk": [
    { to: "Railway Station", distance: 1, time: 3 },
    { to: "Race Course", distance: 2, time: 5 },
    { to: "Dalanwala", distance: 3, time: 7 }
  ],

  "Gandhi Park": [
    { to: "Clock Tower", distance: 0.3, time: 1 },
    { to: "EC Road", distance: 1, time: 3 }
  ],

  "Subhash Nagar": [
    { to: "ISBT Dehradun", distance: 3, time: 7 },
    { to: "Kargi Chowk", distance: 2, time: 5 },
    { to: "Premnagar", distance: 5, time: 12 },
    { to: "Majra", distance: 2, time: 5 }
  ],

  "Majra": [
    { to: "Subhash Nagar", distance: 2, time: 5 },
    { to: "Kargi Chowk", distance: 1, time: 3 },
    { to: "Kedarpuram", distance: 2, time: 5 }
  ],

  "Doon University": [
    { to: "ISBT Dehradun", distance: 2, time: 5 },
    { to: "Premnagar", distance: 3, time: 7 },
    { to: "Nepali Farm", distance: 3, time: 7 }
  ],

  "Haridwar Bypass": [
    { to: "Kargi Chowk", distance: 2, time: 4 },
    { to: "Araghar Chowk", distance: 3, time: 7 },
    { to: "Ring Road", distance: 2, time: 5 }
  ],

  "Nepali Farm": [
    { to: "Doon University", distance: 3, time: 7 },
    { to: "Kedarpuram", distance: 2, time: 5 },
    { to: "Banjarawala", distance: 4, time: 10 }
  ],

  "Ring Road": [
    { to: "Araghar Chowk", distance: 2, time: 5 },
    { to: "Haridwar Bypass", distance: 2, time: 5 },
    { to: "Kedarpuram", distance: 1, time: 3 },
    { to: "Turner Road", distance: 1, time: 3 }
  ],

  "IT Park": [
    { to: "Pacific Mall", distance: 2, time: 5 },
    { to: "Rajpur Road", distance: 3, time: 7 },
    { to: "Indira Nagar", distance: 2, time: 5 }
  ],

  "Clement Town": [
    { to: "Premnagar", distance: 4, time: 10 },
    { to: "Graphic Era", distance: 2, time: 5 },
    { to: "Kuanwala", distance: 1, time: 3 }
  ],

  "Graphic Era": [
    { to: "Clement Town", distance: 2, time: 5 },
    { to: "Kuanwala", distance: 1, time: 3 },
    { to: "Banjarawala", distance: 3, time: 7 }
  ],

  "Kuanwala": [
    { to: "Clement Town", distance: 1, time: 3 },
    { to: "Graphic Era", distance: 1, time: 3 },
    { to: "Banjarawala", distance: 2, time: 5 }
  ],

  "Rispana Bridge": [
    { to: "Dalanwala", distance: 2, time: 5 },
    { to: "Indira Nagar", distance: 3, time: 7 },
    { to: "Race Course", distance: 2, time: 5 }
  ],

  "Turner Road": [
    { to: "Araghar Chowk", distance: 2, time: 5 },
    { to: "Ring Road", distance: 1, time: 3 },
    { to: "Patel Nagar", distance: 2, time: 5 },
    { to: "Race Course", distance: 1, time: 3 }
  ],

  "Vasant Vihar": [
    { to: "Ballupur Chowk", distance: 2, time: 5 },
    { to: "Garhi Cantt", distance: 3, time: 7 },
    { to: "Kaonli", distance: 2, time: 5 }
  ],

  "Indira Nagar": [
    { to: "IT Park", distance: 2, time: 5 },
    { to: "Rispana Bridge", distance: 3, time: 7 },
    { to: "Dalanwala", distance: 2, time: 5 }
  ],

  "Rajpur": [
    { to: "Sahastradhara", distance: 5, time: 12 },
    { to: "Mussoorie Road", distance: 3, time: 8 },
    { to: "Garhi Cantt", distance: 3, time: 8 }
  ],

  "Dalanwala": [
    { to: "Laxman Chowk", distance: 3, time: 7 },
    { to: "Rispana Bridge", distance: 2, time: 5 },
    { to: "Indira Nagar", distance: 2, time: 5 }
  ],

  "Race Course": [
    { to: "Laxman Chowk", distance: 2, time: 5 },
    { to: "Turner Road", distance: 1, time: 3 },
    { to: "Rispana Bridge", distance: 2, time: 5 }
  ],

  "Banjarawala": [
    { to: "Nepali Farm", distance: 4, time: 10 },
    { to: "Graphic Era", distance: 3, time: 7 },
    { to: "Kuanwala", distance: 2, time: 5 }
  ],

  "Selaqui": [
    { to: "Premnagar", distance: 8, time: 20 },
    { to: "Clement Town", distance: 7, time: 18 }
  ],

  "Bhimtal Chowk": [
    { to: "Ballupur Chowk", distance: 2, time: 5 },
    { to: "Doonga House", distance: 2, time: 5 },
    { to: "Kaonli", distance: 1, time: 3 }
  ],

  "Kaonli": [
    { to: "Ballupur Chowk", distance: 3, time: 7 },
    { to: "Vasant Vihar", distance: 2, time: 5 },
    { to: "Bhimtal Chowk", distance: 1, time: 3 }
  ]
};

// --------------------------------------------------
// BFS — Least Stops
// --------------------------------------------------
export function bfsLeastStops(graph, start, end) {
  if (!graph[start] || !graph[end]) return null;
  
  const queue = [[start]];
  const visited = new Set([start]);

  while (queue.length) {
    const path = queue.shift();
    const node = path[path.length - 1];

    if (node === end) return path;

    for (const neighbor of graph[node] || []) {
      if (!visited.has(neighbor.to)) {
        visited.add(neighbor.to);
        queue.push([...path, neighbor.to]);
      }
    }
  }
  return null;
}

// --------------------------------------------------
// Dijkstra — Shortest / Fastest Route
// --------------------------------------------------
export function dijkstra(graph, start, end, weight = "distance") {
  if (!graph[start] || !graph[end]) return { path: [], total: Infinity };

  const distances = {};
  const prev = {};
  const nodes = new Set(Object.keys(graph));

  for (const node of nodes) {
    distances[node] = Infinity;
    prev[node] = null;
  }

  distances[start] = 0;

  while (nodes.size) {
    let current = null;

    for (const node of nodes) {
      if (current === null || distances[node] < distances[current]) {
        current = node;
      }
    }

    if (current === null) break;
    nodes.delete(current);

    if (current === end) break;

    for (const neighbor of graph[current] || []) {
      const alt = distances[current] + neighbor[weight];

      if (alt < distances[neighbor.to]) {
        distances[neighbor.to] = alt;
        prev[neighbor.to] = current;
      }
    }
  }

  const path = [];
  let node = end;

  while (node) {
    path.unshift(node);
    node = prev[node];
  }

  if (!path.includes(start)) return { path: [], total: Infinity };

  return { path, total: distances[end] };
}

// --------------------------------------------------
// Convert stop path → coordinates for Map Polyline
// --------------------------------------------------
export function pathToLatLng(path, coordinates) {
  return path.map((stop) => {
    const coord = coordinates[stop];
    return coord ? [coord.lat, coord.lng] : null;
  }).filter(coord => coord !== null);
}

// import { coordinates } from "./coordinates.js";

// // Haversine formula for distance between lat/lng
// function distance(a, b) {
//   const R = 6371;
//   const toRad = deg => deg * (Math.PI / 180);

//   const dLat = toRad(b.lat - a.lat);
//   const dLng = toRad(b.lng - a.lng);
//   const lat1 = toRad(a.lat);
//   const lat2 = toRad(b.lat);

//   const sinLat = Math.sin(dLat / 2);
//   const sinLng = Math.sin(dLng / 2);

//   const h =
//     sinLat * sinLat +
//     Math.cos(lat1) * Math.cos(lat2) * (sinLng * sinLng);

//   return 2 * R * Math.asin(Math.sqrt(h));
// }

// const stops = Object.keys(coordinates);
// export const graph = {};

// // Build adjacency list
// for (let stop of stops) {
//   const current = coordinates[stop];

//   // Rank all other stops by distance
//   const nearest = stops
//     .filter((s) => s !== stop)
//     .map((s) => ({
//       name: s,
//       dist: distance(current, coordinates[s]),
//     }))
//     .sort((a, b) => a.dist - b.dist)
//     .slice(0, 3); // 3 closest stops

//   graph[stop] = nearest.map((n) => n.name);
// }

// // Ensure bidirectional edges
// for (let stop of stops) {
//   for (let neighbor of graph[stop]) {
//     if (!graph[neighbor].includes(stop)) {
//       graph[neighbor].push(stop);
//     }
//   }
// }


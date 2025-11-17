// import React, { useState, useEffect } from "react";
// import { bfsLeastStops, dijkstra, graph } from "../utils/graph";
// import "./Home.css";
// import Map from "./map";

// function Home() {
//   const [from, setFrom] = useState("");
//   const [to, setTo] = useState("");
//   const [routeType, setRouteType] = useState("Shortest");
//   const [result, setResult] = useState(null);

//   const handleSearch = () => {
//     if (!from || !to) {
//       alert("Please select both From and To stops.");
//       return;
//     }

//     console.log("From:", from, "To:", to, "RouteType:", routeType);

//     let computedResult = null;

//     // --- Least Stops (BFS) ---
//     if (routeType === "Least Stops") {
//       const path = bfsLeastStops(graph, from, to);
//       if (!path) {
//         computedResult = { message: "No route found." };
//       } else {
//         let totalDistance = 0;
//         let totalTime = 0;
//         for (let i = 0; i < path.length - 1; i++) {
//           const edge = graph[path[i]].find((n) => n.to === path[i + 1]);
//           totalDistance += edge.distance;
//           totalTime += edge.time;
//         }
//         computedResult = {
//           routeType,
//           path,
//           distance: totalDistance,
//           time: totalTime,
//         };
//       }
//     }

//     // --- Dijkstra (Shortest or Fastest) ---
//     else {
//       const weight = routeType === "Shortest" ? "distance" : "time";
//       const { path, total } = dijkstra(graph, from, to, weight);

//       if (!path || path.length === 0 || total === Infinity) {
//         computedResult = { message: "No route found." };
//       } else {
//         let totalDistance = 0;
//         let totalTime = 0;
//         for (let i = 0; i < path.length - 1; i++) {
//           const edge = graph[path[i]].find((n) => n.to === path[i + 1]);
//           totalDistance += edge.distance;
//           totalTime += edge.time;
//         }
//         computedResult = {
//           routeType,
//           path,
//           distance: totalDistance,
//           time: totalTime,
//         };
//       }
//     }

//     console.log("Computed Result:", computedResult);
//     setResult(computedResult);

//     if (computedResult && computedResult.path && mapObj) {
//       const coords = computedResult.path.map((stop) => {
//         return [coordinates[stop].lat, coordinates[stop].lng];
//       });

//       new mappls.Polyline({
//         map: mapObj,
//         positions: coords,
//       });

//       mapObj.setCenter(coords[0]);
//     }
//   };

//   return (
//     <div className="home-container">
//       <div className="hero">
//         <h1>Smart Bus Route Optimization</h1>
//         <p>Plan the fastest and most efficient route for your journey</p>

//         <div className="form">
//           <select value={from} onChange={(e) => setFrom(e.target.value)}>
//             <option value="">From</option>
//             {Object.keys(graph).map((stop, idx) => (
//               <option key={idx} value={stop}>
//                 {stop}
//               </option>
//             ))}
//           </select>

//           <select value={to} onChange={(e) => setTo(e.target.value)}>
//             <option value="">To</option>
//             {Object.keys(graph)
//               .filter((stop) => stop !== from)
//               .map((stop, idx) => (
//                 <option key={idx} value={stop}>
//                   {stop}
//                 </option>
//               ))}
//           </select>

//           <select
//             value={routeType}
//             onChange={(e) => setRouteType(e.target.value)}
//           >
//             <option value="Shortest">Shortest</option>
//             <option value="Fastest">Fastest</option>
//             <option value="Least Stops">Least Stops</option>
//           </select>

//           <button onClick={handleSearch}>Find Route</button>
//         </div>
//       </div>

//       <div className="result">
//         {result ? (
//           result.message ? (
//             <div className="card">
//               <p>{result.message}</p>
//             </div>
//           ) : (
//             <div className="card">
//               <h2>{result.routeType} Route</h2>
//               <p>
//                 <strong>Route:</strong> {result.path.join(" → ")}
//               </p>
//               {result.distance !== undefined && (
//                 <p>
//                   <strong>Distance:</strong> {result.distance} km
//                 </p>
//               )}
//               {result.time !== undefined && (
//                 <p>
//                   <strong>Estimated Time:</strong> {result.time} mins
//                 </p>
//               )}
//             </div>
//           )
//         ) : (
//           <div className="placeholder">
//             <p>Select your route above to see results here.</p>
//           </div>
//         )}
//         <Map />
//       </div>
//     </div>
//   );
// }

// export default Home;

import React, { useState, useEffect } from "react";
import { bfsLeastStops, dijkstra, graph } from "../utils/graph";
import "./Home.css";
import Map from "./map";

function Home() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [routeType, setRouteType] = useState("Shortest");
  const [result, setResult] = useState(null);
  const [routePath, setRoutePath] = useState([]); // Add this state

  const handleSearch = () => {
    if (!from || !to) {
      alert("Please select both From and To stops.");
      return;
    }

    console.log("From:", from, "To:", to, "RouteType:", routeType);

    let computedResult = null;

    // --- Least Stops (BFS) ---
    if (routeType === "Least Stops") {
      const path = bfsLeastStops(graph, from, to);
      if (!path) {
        computedResult = { message: "No route found." };
        setRoutePath([]);
      } else {
        let totalDistance = 0;
        let totalTime = 0;
        for (let i = 0; i < path.length - 1; i++) {
          const edge = graph[path[i]].find((n) => n.to === path[i + 1]);
          totalDistance += edge.distance;
          totalTime += edge.time;
        }
        computedResult = {
          routeType,
          path,
          distance: totalDistance,
          time: totalTime,
        };
        setRoutePath(path); // Set the route path
      }
    }

    // --- Dijkstra (Shortest or Fastest) ---
    else {
      const weight = routeType === "Shortest" ? "distance" : "time";
      const { path, total } = dijkstra(graph, from, to, weight);

      if (!path || path.length === 0 || total === Infinity) {
        computedResult = { message: "No route found." };
        setRoutePath([]);
      } else {
        let totalDistance = 0;
        let totalTime = 0;
        for (let i = 0; i < path.length - 1; i++) {
          const edge = graph[path[i]].find((n) => n.to === path[i + 1]);
          totalDistance += edge.distance;
          totalTime += edge.time;
        }
        computedResult = {
          routeType,
          path,
          distance: totalDistance,
          time: totalTime,
        };
        setRoutePath(path); // Set the route path
      }
    }

    console.log("Computed Result:", computedResult);
    setResult(computedResult);
  };

  return (
    <div className="home-container">
      <div className="hero">
        <h1>Smart Bus Route Optimization</h1>
        <p>Plan the fastest and most efficient route for your journey</p>

        <div className="form">
          <select value={from} onChange={(e) => setFrom(e.target.value)}>
            <option value="">From</option>
            {Object.keys(graph).map((stop, idx) => (
              <option key={idx} value={stop}>
                {stop}
              </option>
            ))}
          </select>

          <select value={to} onChange={(e) => setTo(e.target.value)}>
            <option value="">To</option>
            {Object.keys(graph)
              .filter((stop) => stop !== from)
              .map((stop, idx) => (
                <option key={idx} value={stop}>
                  {stop}
                </option>
              ))}
          </select>

          <select
            value={routeType}
            onChange={(e) => setRouteType(e.target.value)}
          >
            <option value="Shortest">Shortest</option>
            <option value="Fastest">Fastest</option>
            <option value="Least Stops">Least Stops</option>
          </select>

          <button onClick={handleSearch}>Find Route</button>
        </div>
      </div>

      <div className="result">
        {result ? (
          result.message ? (
            <div className="card">
              <p>{result.message}</p>
            </div>
          ) : (
            <div className="card">
              <h2>{result.routeType} Route</h2>
              <p>
                <strong>Route:</strong> {result.path.join(" → ")}
              </p>
              {result.distance !== undefined && (
                <p>
                  <strong>Distance:</strong> {result.distance} km
                </p>
              )}
              {result.time !== undefined && (
                <p>
                  <strong>Estimated Time:</strong> {result.time} mins
                </p>
              )}
            </div>
          )
        ) : (
          <div className="placeholder">
            <p>Select your route above to see results here.</p>
          </div>
        )}

        {/* Pass routePath to Map component */}
        <Map path={routePath} />
      </div>
    </div>
  );
}

export default Home;

// import React, { useState } from "react";
// import { graph, bfsLeastStops, dijkstra } from "../utils/graph";
// import { stops } from "../data/stops";
// import MapView from "../components/MapView";
// import "./Home.css";

// function Home() {
//   const [from, setFrom] = useState("");
//   const [to, setTo] = useState("");
//   const [routeType, setRouteType] = useState("Shortest");
//   const [result, setResult] = useState(null);
//   const [routePath, setRoutePath] = useState([]);

//   const handleSearch = () => {
//     if (!from || !to) return alert("Select both From and To stops.");

//     let output = null;

//     if (routeType === "Least Stops") {
//       const path = bfsLeastStops(graph, from, to);

//       if (!path) {
//         output = { message: "No route found." };
//       } else {
//         output = { routeType, path };
//       }
//     } else {
//       const { path, total } = dijkstra(graph, from, to);

//       if (!path || path.length === 0 || total === Infinity) {
//         output = { message: "No route found." };
//       } else {
//         output = { routeType, path, distance: total };
//       }
//     }

//     setResult(output);

//     if (output.path) setRoutePath(output.path);
//   };

//   return (
//     <div className="home-container">
//       <div className="controls">
//         <h1>🚍 Smart Bus Route Finder</h1>

//         <select value={from} onChange={(e) => setFrom(e.target.value)}>
//           <option value="">From</option>
//           {stops.map((s) => (
//             <option key={s.name} value={s.name}>
//               {s.name}
//             </option>
//           ))}
//         </select>

//         <select value={to} onChange={(e) => setTo(e.target.value)}>
//           <option value="">To</option>
//           {stops
//             .filter((s) => s.name !== from)
//             .map((s) => (
//               <option key={s.name} value={s.name}>
//                 {s.name}
//               </option>
//             ))}
//         </select>

//         <select
//           value={routeType}
//           onChange={(e) => setRouteType(e.target.value)}
//         >
//           <option value="Shortest">Shortest</option>
//           <option value="Least Stops">Least Stops</option>
//         </select>

//         <button onClick={handleSearch}>Find Route</button>

//         {result && (
//           <div className="result-box">
//             {result.message ? (
//               <p>{result.message}</p>
//             ) : (
//               <>
//                 <h2>{result.routeType}</h2>
//                 <p>
//                   <strong>Route:</strong> {result.path.join(" → ")}
//                 </p>
//                 {result.distance && (
//                   <p>
//                     <strong>Total Distance:</strong> {result.distance} km
//                   </p>
//                 )}
//               </>
//             )}
//           </div>
//         )}
//       </div>

//       <div className="map-box">
//         <MapView route={routePath} />
//       </div>
//     </div>
//   );
// }

// export default Home;

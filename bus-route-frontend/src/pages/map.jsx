// import { useEffect } from "react";

// export default function Map() {
//   useEffect(() => {
//     const script = document.createElement("script");
//     script.src =
//       "https://apis.mappls.com/advancedmaps/api/8f68b451929de9d87016cec582356dd2/map_sdk?layer=vector&v=3.0&callback=initMap";
//     script.async = true;
//     document.body.appendChild(script);

//     window.initMap = function () {
//       var map = new mappls.Map("map", {
//         center: [30.3165, 78.0322], // Dehradun
//         zoom: 12,
//       });

//       // Route API call
//       fetch(
//         "https://apis.mappls.com/advancedmaps/v1/8f68b451929de9d87016cec582356dd2/route_eta?source=30.3165,78.0322&destination=30.3451,78.0532"
//       )
//         .then((res) => res.json())
//         .then((data) => {
//           if (!data || !data.routes) return;

//           let points = data.routes[0].geometry.coordinates.map((c) => ({
//             lat: c[1],
//             lng: c[0],
//           }));

//           mappls.Polyline({
//             map: map,
//             strokeColor: "#0000FF",
//             strokeOpacity: 0.8,
//             strokeWeight: 5,
//             path: points,
//           });
//         });
//     };
//   }, []);

//   return (
//     <div style={{ height: "100vh", width: "100%" }}>
//       <div id="map" style={{ height: "100%", width: "100%" }}></div>
//     </div>
//   );
// }

// import { useEffect } from "react";


// export default function Map() {
// useEffect(() => {
// const script = document.createElement("script");
// script.src =
// "https://apis.mappls.com/advancedmaps/api/8f68b451929de9d87016cec582356dd2/map_sdk?layer=vector&v=3.0&callback=initMap";
// script.async = true;
// document.body.appendChild(script);


// window.initMap = function () {
// var map = new mappls.Map("map", {
// center: [30.3165, 78.0322],
// zoom: 12,
// });


// fetch(
// "https://apis.mappls.com/advancedmaps/v1/8f68b451929de9d87016cec582356dd2/route_eta?source=30.3165,78.0322&destination=30.3451,78.0532"
// )
// .then((res) => res.json())
// .then((data) => {
// if (!data || !data.routes) return;


// let points = data.routes[0].geometry.coordinates.map((c) => ({
// lat: c[1],
// lng: c[0],
// }));


// mappls.Polyline({
// map: map,
// strokeColor: "#0000FF",
// strokeOpacity: 0.8,
// strokeWeight: 5,
// path: points,
// });
// });
// };
// }, []);


// return (
// <div style={{ height: "100vh", width: "100%" }}>
// <div id="map" style={{ height: "100%", width: "100%" }}></div>
// </div>
// );
// }


// import { useEffect } from "react";
// import { coordinates } from "../utils/coordinates";

// export default function Map({ path }) {
//   useEffect(() => {
//     const script = document.createElement("script");
//     script.src =
//       "https://apis.mappls.com/advancedmaps/api/8f68b451929de9d87016cec582356dd2/map_sdk?layer=vector&v=3.0";
//     script.async = true;
//     document.body.appendChild(script);

//     script.onload = () => {
//       window.mapObj = new mappls.Map("map", {
//         zoom: 12,
//         center: [30.3244, 78.0411],
//       });
//     };
//   }, []);

//   useEffect(() => {
//     if (!path || path.length < 2 || !window.mapObj) return;

//     async function drawFullRoute() {
//       window.mapObj.remove(); // clear old map
//       window.mapObj = new mappls.Map("map", { zoom: 12 });

//       for (let i = 0; i < path.length - 1; i++) {
//         const A = coordinates[path[i]];
//         const B = coordinates[path[i + 1]];

//         const url = `https://apis.mappls.com/advancedmaps/v1/8f68b451929de9d87016cec582356dd2/route_eta?source=${A.lat},${A.lng}&destination=${B.lat},${B.lng}`;

//         const res = await fetch(url);
//         const data = await res.json();
//         if (!data.routes) continue;

//         const coords = data.routes[0].geometry.coordinates.map((c) => ({
//           lat: c[1],
//           lng: c[0],
//         }));

//         new mappls.Polyline({
//           map: window.mapObj,
//           path: coords,
//           strokeColor: "#0055FF",
//           strokeOpacity: 0.9,
//           strokeWeight: 5,
//         });
//       }
//     }

//     drawFullRoute();
//   }, [path]);

//   return <div id="map" style={{ width: "100%", height: "500px" }}></div>;
// }

import { useEffect, useRef } from "react";
import { coordinates } from "../utils/coordinates";

export default function Map({ path }) {
  const mapInitialized = useRef(false);
  const polylinesRef = useRef([]);

  useEffect(() => {
    if (!mapInitialized.current) {
      const script = document.createElement("script");
      script.src = "https://apis.mappls.com/advancedmaps/api/8f68b451929de9d87016cec582356dd2/map_sdk?layer=vector&v=3.0";
      script.async = true;
      
      script.onload = () => {
        window.mapObj = new mappls.Map("map", {
          zoom: 12,
          center: [30.3244, 78.0411],
        });
        mapInitialized.current = true;
      };

      document.body.appendChild(script);
    }
  }, []);

  useEffect(() => {
    if (!path || path.length < 2 || !window.mapObj) return;

    // Clear previous polylines
    polylinesRef.current.forEach(polyline => {
      if (polyline && polyline.remove) polyline.remove();
    });
    polylinesRef.current = [];

    // Convert path to coordinates
    // const routeCoords = path.map(stop => {
    //   const coord = coordinates[stop];
    //   return coord ? [coord.lat, coord.lng] : null;
    // }).filter(coord => coord !== null);

    const routeCoords = path
  .map(stop => {
    const coord = coordinates[stop];
    if (!coord) {
      console.warn("Missing coordinates for stop:", stop);
      return null;
    }
    return [coord.lat, coord.lng];
  })
  .filter(Boolean);


    if (routeCoords.length < 2) return;

    // Draw the route
    const polyline = new mappls.Polyline({
      map: window.mapObj,
      path: routeCoords,
      strokeColor: "#0055FF",
      strokeOpacity: 0.9,
      strokeWeight: 5,
    });

    polylinesRef.current.push(polyline);

    // Fit map to show entire route
    const bounds = new mappls.LatLngBounds();
    routeCoords.forEach(coord => bounds.extend(coord));
    window.mapObj.fitBounds(bounds);

  }, [path]);

  return <div id="map" style={{ width: "100%", height: "500px", marginTop: "20px", border: "2px solid #120f0fff", borderRadius: "8px" }}></div>;
}

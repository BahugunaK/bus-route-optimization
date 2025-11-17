// import React, { useEffect, useRef, useState } from "react";
// import stops from "../data/stops";

// function MapView({ route }) {
//   const mapRef = useRef(null);
//   const [mapObj, setMapObj] = useState(null);
//   const [polyline, setPolyline] = useState(null);

//   // Load Mappls SDK
//   useEffect(() => {
//     const script = document.createElement("script");
//     script.src =
//       "https://apis.mappls.com/advancedmaps/api/8f68b451929de9d87016cec582356dd2/map_sdk?layer=vector&v=3.0&callback=initMap";
//     script.async = true;

//     window.initMap = () => {
//       const map = new mappls.Map("map-container", {
//         center: [30.3244, 78.0447], // Clock Tower
//         zoom: 12,
//       });

//       setMapObj(map);

//       // Add markers for all stops
//       stops.forEach((s) => {
//         new mappls.Marker({
//           map: map,
//           position: { lat: s.lat, lng: s.lng },
//           title: s.name,
//         });
//       });
//     };

//     document.body.appendChild(script);
//   }, []);

//   // Draw route whenever "route" changes
//   useEffect(() => {
//     if (!mapObj || !route || route.length === 0) return;

//     console.log("Drawing route:", route);

//     const coords = route.map((stopName) => {
//       const s = stops.find((x) => x.name === stopName);
//       return { lat: s.lat, lng: s.lng };
//     });

//     // remove old line
//     if (polyline) polyline.remove();

//     const newLine = new mappls.Polyline({
//       map: mapObj,
//       path: coords,
//       strokeColor: "#0066ff",
//       strokeOpacity: 0.9,
//       strokeWeight: 5,
//     });

//     setPolyline(newLine);

//     // center map on first stop
//     mapObj.setCenter(coords[0]);

//   }, [route, mapObj]);

//   return (
//     <div
//       id="map-container"
//       style={{
//         width: "100%",
//         height: "100%",
//         borderRadius: "10px",
//       }}
//     ></div>
//   );
// }

// export default MapView;

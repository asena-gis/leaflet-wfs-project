# WebGIS Application: Leaflet.js & WFS Integration

A lightweight, high-performance web mapping application built with Leaflet.js. This project demonstrates how to connect OGC web services, manage dynamic map layers, and interact with geospatial vector features directly from a web browser.

## 🚀 Key Features

*   **WFS Service Integration:** Successfully loads and displays dynamic vector data from a Web Feature Service (WFS).
*   **Vector Feature Interactivity:** Automatically zooms and centers the map view onto any selected vector feature upon user interaction.
*   **Basemap Swapping:** Built-in Layer Control allowing users to switch dynamically between different satellite and street map backgrounds.
*   **Clean Architecture:** Built purely with frontend vanilla technologies without complex local installations.

## 🛠️ Built With

*   [Leaflet.js](https://leafletjs.com) - Mobile-friendly interactive maps JavaScript library
*   HTML5 / CSS3 / JavaScript (ES6)
*   OGC Web Feature Service (WFS)

## 📌 How It Works

1.  The map initializes with a default basemap and centers on a predefined coordinate.
2.  A fetch request connects to the WFS server to load spatial vectors as GeoJSON layers.
3.  Clicking or selecting a vector triggers Leaflet's `fitBounds` method to smoothly zoom into the feature's geometry.
4.  The layer control tool allows quick toggling between multi-provider base maps.

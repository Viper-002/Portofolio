const kaart = L.map("kaart").setView([51.3322, 4.3708], 9);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

const logo = L.icon({
    iconUrl: "assets/favicon/icon.svg",
    iconSize: [48,48],
    iconAnchor: [24,24],
    popupAnchor: [0,-26]
});

L.marker([51.3322, 4.3708], {icon: logo, alt:"Stabroek", title: "Stabroek"})
    .addTo(kaart)
    .bindPopup("Stabroek");

// L.rectangle([[51.3122, 4.3408], [51.3522, 4.4008]], { color: "#e60005", weight: 2 }).addTo(kaart);

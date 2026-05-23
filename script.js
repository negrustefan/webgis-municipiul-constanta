const map = L.map('map').setView([44.1598, 28.6348], 12);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

const limita = L.geoJSON(null, {
    style: {
        color: "red",
        weight: 3,
        fillOpacity: 0
    }
});

const ape = L.geoJSON(null, {
    style: {
        color: "blue",
        weight: 2,
        fillColor: "blue",
        fillOpacity: 0.4
    }
});

const drumuri = L.geoJSON(null, {
    style: {
        color: "black",
        weight: 1
    }
});

const cladiri = L.geoJSON(null, {
    style: {
        color: "gray",
        weight: 1,
        fillColor: "gray",
        fillOpacity: 0.5
    }
});

const cladiriStatiune = L.geoJSON(null, {
    style: {
        color: "purple",
        weight: 1,
        fillColor: "purple",
        fillOpacity: 0.5
    }
});

fetch("data/limita.geojson")
    .then(response => response.json())
    .then(data => {
        limita.addData(data).addTo(map);
        map.fitBounds(limita.getBounds());
    });

fetch("data/ape.geojson")
    .then(response => response.json())
    .then(data => {
        ape.addData(data);
    });

fetch("data/drumuri.geojson")
    .then(response => response.json())
    .then(data => {
        drumuri.addData(data);
    });

fetch("data/cladiri.geojson")
    .then(response => response.json())
    .then(data => {
        cladiri.addData(data);
    });

fetch("data/cladiri_statiune.geojson")
    .then(response => response.json())
    .then(data => {
        cladiriStatiune.addData(data);
    });

const overlayMaps = {
    "Limită UAT Constanța": limita,
    "Ape / lacuri": ape,
    "Drumuri": drumuri,
    "Clădiri": cladiri,
    "Clădiri stațiunea Mamaia": cladiriStatiune
};

L.control.layers(null, overlayMaps).addTo(map);

L.control.scale().addTo(map);
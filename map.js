var map = L.map('map').setView([36.208, -115.983], 11);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

L.marker([36.208, -115.983]).addTo(map);

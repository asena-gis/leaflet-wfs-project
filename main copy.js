// Haritayı oluştur

// const = değişken  . başlangıçta tüm değişkenleri tanımla

//L. leaflet kütüphanesinin komutları

// false hartia zoom işaretlerini göstermez + ve - olarak . true dersen gösterir.
const map = L.map('map', {
  zoomControl: false
});

// ----------------------
// BASEMAP TANIMLARI
// ----------------------

//tile layer= 
const osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap contributors'
});

const satellite = L.tileLayer(
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  {
    attribution: 'Tiles &copy; Esri'
  }
);

const dark = L.tileLayer(
  'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
  {
    attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
  }
);

const light = L.tileLayer(
  'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
  {
    attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
  }
);

// Başlangıç haritası

// ()= js'de fonksiyonları çalıştırmak için parantez kullanılır. parantez içndeki map = const map
osm.addTo(map);

// Ankara merkez extent
const ankaraCenterBounds = [
  [39.82, 32.68],
  [40.02, 33.02]
];

map.fitBounds(ankaraCenterBounds);

// ----------------------
// BASEMAP DEĞİŞTİRME
// ----------------------
const baseMaps = {
  osm,
  satellite,
  dark,
  light
};

//getElementByID= HTML sayfasında div id tag içinde belirttiğim basemapToggle buraya eklemek

const basemapToggle = document.getElementById('basemapToggle');
const basemapPanel = document.getElementById('basemapPanel');
const basemapItems = document.querySelectorAll('.basemap-item');

basemapToggle.addEventListener('click', function (e) {
  e.stopPropagation();
  basemapPanel.classList.toggle('hidden');
});

basemapItems.forEach(item => {
  item.addEventListener('click', function () {
    const selectedMap = this.dataset.map;

    Object.values(baseMaps).forEach(layer => {
      if (map.hasLayer(layer)) {
        map.removeLayer(layer);
      }
    });

    baseMaps[selectedMap].addTo(map);
    basemapPanel.classList.add('hidden');
  });
});

document.addEventListener('click', function (e) {
  if (!basemapPanel.contains(e.target) && e.target !== basemapToggle) {
    basemapPanel.classList.add('hidden');
  }
});

// ----------------------
// KONUM BUTONU
// ----------------------
//let= veriyi kaydeetmek (js es6 = var karşılığı = son dil)

let locationMarker;
let locationCircle;

document.getElementById('locateBtn').addEventListener('click', function () {
  map.locate({
    setView: true,
    maxZoom: 15
  });
});

map.on('locationfound', function (e) {
  const radius = e.accuracy;

  if (locationMarker) map.removeLayer(locationMarker);
  if (locationCircle) map.removeLayer(locationCircle);

  locationMarker = L.marker(e.latlng)
    .addTo(map)
    .bindPopup('Mevcut konumunuz')
    .openPopup();

  locationCircle = L.circle(e.latlng, {
    radius: radius,
    color: '#3388ff',
    fillColor: '#3388ff',
    fillOpacity: 0.15
  }).addTo(map);
});

map.on('locationerror', function (e) {
  alert('Konum alınamadı: ' + e.message);
});

// ----------------------
// WFS PANEL
// ----------------------
const wfsBtn = document.getElementById('wfsBtn');
const wfsPanel = document.getElementById('wfsPanel');
const closeWfsPanel = document.getElementById('closeWfsPanel');
const loadWfsBtn = document.getElementById('loadWfsBtn');
const wfsList = document.getElementById('wfsList');

wfsBtn.addEventListener('click', function () {
  wfsPanel.classList.toggle('hidden');
});

closeWfsPanel.addEventListener('click', function () {
  wfsPanel.classList.add('hidden');
});

// ----------------------

const wfsUrl =
  "https://ahocevar.com/geoserver/wfs?service=WFS&version=1.0.0&request=GetFeature&typeName=topp:states&outputFormat=application/json";

// WFS katmanı
   let wfsGeoJsonLayer;



// İki öznitelik seçmek için yardımcı fonksiyon
function getTwoAttributes(props) {
  return {
    firstValue: props.STATE_NAME || props.name || props.adi || 'Kayıt adı yok',
    secondValue: props.STATE_ABBR || props.id || props.POP2000 || 'Ek bilgi yok'
  };
}

// Veriyi listeye yükle

//fetch=JavaScript'te bir sunucudan (API) veri almak veya sunucuya veri göndermek için kullanılan, tarayıcılarda yerleşik olarak bulunan bir fonksiyondur.

loadWfsBtn.addEventListener('click', async function () {
  try {
    const response = await fetch(wfsUrl);
    const data = await response.json();

    wfsList.innerHTML = '';

    if (wfsGeoJsonLayer) {
      map.removeLayer(wfsGeoJsonLayer);
    }

    wfsGeoJsonLayer = L.geoJSON(data, {
      onEachFeature: function (feature, layer) {
        const props = feature.properties || {};
        const popupContent = Object.entries(props)
          .map(([key, value]) => `<b>${key}</b>: ${value}`)
          .join('<br>');
        layer.bindPopup(popupContent);
      }
    }).addTo(map);

    if (data.features && data.features.length > 0) {
      data.features.forEach((feature, index) => {
        const props = feature.properties || {};
        const { firstValue, secondValue } = getTwoAttributes(props);

        const li = document.createElement('li');

        li.innerHTML = `
  <div>${firstValue}</div>
  <div>${secondValue}</div>
`;

        li.addEventListener('click', function () {
          const tempLayer = L.geoJSON(feature);
          const bounds = tempLayer.getBounds();

          if (bounds.isValid()) {
            map.fitBounds(bounds);
          }

          tempLayer.remove();
        });

        wfsList.appendChild(li);
      });

      map.fitBounds(wfsGeoJsonLayer.getBounds());
    } else {
      const li = document.createElement('li');
      li.textContent = 'Veri bulunamadı.';
      wfsList.appendChild(li);
    }
  } catch (error) {
    console.error(error);
    alert('WFS verisi alınamadı. URL veya CORS problemi olabilir.');
  }
});
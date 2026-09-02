const map = new mapboxgl.Map({
    accessToken: mapToken,
    container: 'map',
    style: 'mapbox://styles/mapbox/outdoors-v12',
    center: coordinates,
    zoom: 12
});

const popup = new mapboxgl
    .Popup({
    closeButton: false,
    closeOnClick: false,
    offset: 35 // Adds a slight gap between the marker and popup
    })
    .setHTML(`<h6>${markerCity}, ${markerCountry}</h6><p>Exact location reveals after booking</p>`);

const el = document.createElement('div');
el.id = 'marker';
el.style.backgroundImage = `url('${markerIcon}')`;

const marker1 = new mapboxgl
    .Marker(el)
    .setLngLat(coordinates)
    .setPopup(popup)
    .addTo(map);

const markerDiv = marker1.getElement();

markerDiv.addEventListener('mouseenter', () => {
    marker1.togglePopup();
});

markerDiv.addEventListener('mouseleave', () => {
    marker1.togglePopup();
});
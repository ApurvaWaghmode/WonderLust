const mapToken = window.mapToken;
const coordinates = window.coordinates;
const listingTitle =  window.title;

// console.log("Map JS loaded");
// console.log("Mapbox:", typeof mapboxgl);
// console.log("Token:", window.mapToken);
// console.log("Coordinates:", window.coordinates);
// console.log("Map container:", document.getElementById("map"));

if (!mapToken || !coordinates || coordinates.length !== 2) {
    console.error("Map token or coordinates are missing!");
} else {

    mapboxgl.accessToken = mapToken;

    const map = new mapboxgl.Map({
        container: "map",
        style: "mapbox://styles/mapbox/standard",
        projection: "globe",
        zoom: 9,
        center: coordinates
    });

    map.addControl(new mapboxgl.NavigationControl());

    map.scrollZoom.disable();

    map.on("style.load", () => {
        map.setFog({});
    });

    const marker = new mapboxgl.Marker({ color: "red" })
        .setLngLat(coordinates)
        .setPopup(
            new mapboxgl.Popup({ offset: 25 })
                .setHTML(`<h5>${listingTitle}</h5>
                <p>Exact Location will be provided after booking.</p>`)
        )
        .addTo(map);
}
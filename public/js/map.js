

    const mapToken=maptoken;
    mapboxgl.accessToken=maptoken;
    console.log(maptoken);
    const map = new mapboxgl.Map({
        accessToken: 'pk.eyJ1Ijoic2lzb2RpeWF2YXJzaGE0MiIsImEiOiJjbXg3Z3RzanIwMWVuMnhzNmdqczR5eWg2In0.Xte-7hBvUMu7LmYkVF-1lA',
        container: 'map', // container ID
        center: [77.209, 28.6139], // starting position [lng, lat]. Note that lat must be set between -90 and 90
        zoom: 9 // starting zoom
    });


import axios from "axios";

const directionsApi = axios.create({
    baseURL: 'https://api.mapbox.com/directions/v5/mapbox/driving',
    params: {
        alternatives: false,
        language: 'es',
        geometries: 'geojson',
        overview: 'full',
        steps: false,
        access_token: 'pk.eyJ1Ijoic3Nvc2ExMTciLCJhIjoiY2xiZWYxZHh1MDk1MjNycDZuaDhubzI0MyJ9.TbeHdO2St8NGWT1YViIxvA'
    }
})

export default directionsApi
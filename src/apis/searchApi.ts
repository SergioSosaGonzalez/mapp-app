import axios from "axios";

const searchApi = axios.create({
    baseURL: 'https://api.mapbox.com/search/geocode/v6/forward',
    params: {
        limit: 5,
        language: 'es',
        access_token: 'pk.eyJ1Ijoic3Nvc2ExMTciLCJhIjoiY2xiZWYxZHh1MDk1MjNycDZuaDhubzI0MyJ9.TbeHdO2St8NGWT1YViIxvA'
    }
})

export default searchApi
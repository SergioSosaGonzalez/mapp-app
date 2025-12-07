import { createRoot } from 'react-dom/client'
import { MapsApp } from './MapsApp'
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

mapboxgl.accessToken = 'pk.eyJ1Ijoic3Nvc2ExMTciLCJhIjoiY2xiZWYxZHh1MDk1MjNycDZuaDhubzI0MyJ9.TbeHdO2St8NGWT1YViIxvA';

if (!navigator.geolocation) {
  alert('Tu navegador no soporta geolocalización');
  throw new Error('Tu navegador no soporta geolocalización');
}

createRoot(document.getElementById('root')!).render(
  <MapsApp />
)

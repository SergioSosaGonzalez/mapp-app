import { LngLatBounds, Map, Marker, Popup, type AnySourceData } from "mapbox-gl";
import { MapContext } from "./MapContext";
import { useContext, useEffect, useReducer, type JSX } from "react";
import { mapReducer } from "./MapReducer";
import { PlacesContext } from "../places/PlacesContext";
import { directionsApi } from "../../apis";
import type { DirectionsResponse } from "../../interfaces/directions";

export interface MapState {
    isMapReady: boolean;
    map?: Map;
    markers: Marker[];
    getRouteBetweenPoints: (start: [number, number], end: [number, number]) => Promise<void>;
}
interface Props {
    children: JSX.Element | JSX.Element[];
}

const INITIAL_STATE: MapState = {
    isMapReady: false,
    map: undefined,
    markers: [],
    getRouteBetweenPoints: () => Promise.resolve(),
}

export const MapProvider = ({ children }: Props) => {
    const [state, dispatch] = useReducer(mapReducer, INITIAL_STATE);
    const { places } = useContext(PlacesContext);

    useEffect(() => {
        state.markers.forEach(marker => marker.remove());
        const newMarkers: Marker[] = [];
        for (const place of places) {
            const { longitude, latitude } = place.properties.coordinates;
            const popup = new Popup()
                .setHTML(`<h6>${place.properties.name}</h6><p>${place.properties.name_preferred}</p>`);
            const newMarker = new Marker({ color: '#61DAFB' })
                .setLngLat([longitude, latitude])
                .setPopup(popup)
                .addTo(state.map!);
            newMarkers.push(newMarker);
        }
        dispatch({ type: 'setMarkers', payload: newMarkers })
    }, [places])

    const setMap = (map: Map) => {
        const myLocationPopup = new Popup()
            .setHTML('<h4>Ubicación actual</h4>')

        new Marker({ color: '#61DAFB' })
            .setLngLat(map.getCenter())
            .setPopup(myLocationPopup)
            .addTo(map);
        dispatch({ type: 'setMap', payload: map });
    }

    const getRouteBetweenPoints = async (start: [number, number], end: [number, number]) => {
        const resp = await directionsApi.get<DirectionsResponse>(`/${start.join(',')};${end.join(',')}`);
        const { distance, duration, geometry: { coordinates } } = resp.data.routes[0]
        let km = distance / 1000;
        km = Math.round(km * 100);
        km /= 100
        const minutes = Math.floor(duration / 60);
        console.log({ distance: km, minutes });
        const bounds = new LngLatBounds(start, start);
        for (const coord of coordinates) {
            const newCoord = [coord[0], coord[1]];
            bounds.extend({
                lng: newCoord[0],
                lat: newCoord[1]
            });
        }
        state.map?.fitBounds(bounds, {
            padding: 200
        });

        // Polyline
        const sourData: AnySourceData = {
            type: 'geojson',
            data: {
                type: 'FeatureCollection',
                features: [
                    {
                        type: 'Feature',
                        properties: {},
                        geometry: {
                            type: 'LineString',
                            coordinates
                        }
                    }
                ]
            }
        }
        if (state.map?.getLayer('RouteString')) {
            state.map.removeLayer('RouteString');
            state.map.removeSource('RouteString');
        }
        state.map?.addSource('RouteString', sourData);
        state.map?.addLayer({
            id: 'RouteString',
            type: 'line',
            source: 'RouteString',
            layout: {
                'line-join': 'round',
                'line-cap': 'round'
            },
            paint: {
                'line-color': '#226ba3',
                'line-width': 3
            }
        })
    }
    return (
        <MapContext.Provider value={{ ...state, setMap, getRouteBetweenPoints }}>
            {children}
        </MapContext.Provider>
    )
}

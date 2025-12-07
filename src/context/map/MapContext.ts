import { createContext } from "react";
import { Map, Marker } from "mapbox-gl";
interface MapContextProps {
    isMapReady: boolean;
    map?: Map | null;
    setMap: (map: Map) => void;
    markers: Marker[];
    getRouteBetweenPoints: (start: [number, number], end: [number, number]) => Promise<void>;
}

export const MapContext = createContext({} as MapContextProps);
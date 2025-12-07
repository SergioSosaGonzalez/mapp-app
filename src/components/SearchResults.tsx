import { useContext, useState } from "react"
import { PlacesContext } from "../context/places/PlacesContext"
import { LoadingPlaces } from "./"
import type { Feature } from "../interfaces/places";
import { MapContext } from "../context/map/MapContext";

export const SearchResults = () => {
    const { places, isLoadingPlaces, userLocation } = useContext(PlacesContext);
    const { map, getRouteBetweenPoints } = useContext(MapContext);

    const [activeId, setActiveId] = useState("");

    const onClickPlace = (place: Feature) => {
        if (!map) return;
        setActiveId(place.id);
        const { longitude, latitude } = place.properties.coordinates;
        map.flyTo({
            center: [longitude, latitude],
            zoom: 14
        })
    }

    const getRoute = (place: Feature) => {
        if (!userLocation) return;
        const { longitude, latitude } = place.properties.coordinates;
        getRouteBetweenPoints(userLocation, [longitude, latitude]);
    }
    if (isLoadingPlaces) {
        return <LoadingPlaces />
    }

    if (places.length === 0) return (
        <div className="alert alert-primary"> <h6>No hay resultados</h6></div>
    )
    return (
        <ul className="list-group mt-3">
            {
                places.map((place) => {
                    const { id, properties } = place;
                    return (
                        <li
                            key={id}
                            className={`list-group-item list-group-item-action pointer ${activeId === id ? 'active' : ''}`}
                            onClick={() => onClickPlace(place)}
                        >
                            <h6>{properties.name}</h6>
                            <p className="text-muted" style={{ fontSize: '12px' }}>
                                {properties.place_formatted}
                            </p>
                            <button
                                className={`btn btn-sm ${activeId === id ? 'btn-outline-light' : 'btn-outline-primary'}`}
                                onClick={() => getRoute(place)}
                            > Direcciones </button>
                        </li>
                    )
                })}
        </ul>
    )
}

import { useContext } from "react"
import { MapContext, PlacesContext } from "../context"

export const BtnMyLocation = () => {
    const { map, isMapReady } = useContext(MapContext);
    const { userLocation } = useContext(PlacesContext);
    const onClick = () => {
        if (!isMapReady) throw new Error('Mapa no esta listo');
        if (!userLocation) throw new Error('No hay ubicacion');

        map?.flyTo({
            center: userLocation,
            zoom: 14
        })
    }
    return (
        <button
            className='btn btn-primary'
            onClick={onClick}
            style={{
                position: 'fixed',
                top: '20px',
                right: '20px',
                zIndex: 999
            }}>
            Mi Ubicacion
        </button>
    )
}

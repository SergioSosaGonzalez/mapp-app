import { useEffect, useReducer, type JSX } from "react";
import { PlacesContext } from "./PlacesContext";
import { placesReducer } from "./placesReducer";
import { getUserLocation } from "../../helpers";
import { searchApi } from "../../apis";

import type { Feature, PlacesResponse } from "../../interfaces/places";
export interface PlacesState {
    isLoading: boolean;
    userLocation?: [number, number];
    isLoadingPlaces: boolean;
    places: Feature[];
}

interface Props {
    children: JSX.Element | JSX.Element[];
}

const INITIAL_STATE: PlacesState = {
    isLoading: true,
    isLoadingPlaces: false,
    places: [],
    userLocation: undefined,
}

export const PlacesProvider = ({ children }: Props) => {
    const [state, dispatch] = useReducer(placesReducer, INITIAL_STATE);

    useEffect(() => {
        getUserLocation()
            .then((location) => {
                dispatch({ type: 'setUserLocation', payload: location });
            })
            .catch((error) => {
                console.error(error);
            });
    }, []);

    const searchPlacesByTerm = async (query: string): Promise<Feature[]> => {
        if (query.length === 0) {
            dispatch({ type: 'setPlaces', payload: [] });
            return [];
        }
        if (!state.userLocation) throw new Error('User location is required');
        dispatch({ type: 'setLoadingPlaces' });
        const resp = await searchApi.get<PlacesResponse>('', {
            params: {
                q: query,
                proximity: state.userLocation.join(','),
            }
        });
        dispatch({ type: 'setPlaces', payload: resp.data.features })
        return resp.data.features;
    }
    return (
        <PlacesContext.Provider value={{ ...state, searchPlacesByTerm }}>
            {children}
        </PlacesContext.Provider>
    )
}

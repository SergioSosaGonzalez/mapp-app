import { useContext, useRef, type ChangeEvent } from "react"
import { PlacesContext } from "../context/places/PlacesContext"
import { SearchResults } from "./SearchResults";

export const SearchBar = () => {
    const debounceRef = useRef<any>(null);
    const { searchPlacesByTerm } = useContext(PlacesContext);
    const onQueryChanged = (event: ChangeEvent<HTMLInputElement>) => {
        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
        }
        debounceRef.current = setTimeout(() => {
            const { value } = event.target;
            searchPlacesByTerm(value);
        }, 350);
    }
    return (
        <div className="search-container">
            <input
                ref={debounceRef}
                type="text"
                className="form-control"
                placeholder="Buscar"
                onChange={onQueryChanged}
            />
            <SearchResults />
        </div>
    )
}

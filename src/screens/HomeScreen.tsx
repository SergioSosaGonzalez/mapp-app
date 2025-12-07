import { BtnMyLocation, MapView, ReactLogo, SearchBar } from "../components"

export const HomeScreen = () => {
    return (
        <div>
            <MapView />
            <BtnMyLocation />
            <SearchBar />
            <ReactLogo />
        </div>
    )
}

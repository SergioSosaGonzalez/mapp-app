export interface DirectionsResponse {
    routes: Route[];
    waypoints: Waypoint[];
    code: string;
    uuid: string;
}

export interface Route {
    weight_name: string;
    weight: number;
    duration: number;
    distance: number;
    legs: Leg[];
    geometry: Geometry;
}

export interface Geometry {
    coordinates: Array<number[]>;
    type: Type;
}

export type Type = "LineString";

export interface Leg {
    via_waypoints: any[];
    annotation: Annotation;
    admins: Admin[];
    weight: number;
    duration: number;
    steps: Step[];
    distance: number;
    summary: string;
}

export interface Admin {
    iso_3166_1_alpha3: string;
    iso_3166_1: string;
}

export interface Annotation {
    maxspeed: Maxspeed[];
    speed: number[];
    distance: number[];
    duration: number[];
}

export interface Maxspeed {
    unknown?: boolean;
    speed?: number;
    unit?: Unit;
}

export type Unit = "km/h";

export interface Step {
    intersections: Intersection[];
    speedLimitUnit: Unit;
    maneuver: Maneuver;
    speedLimitSign: SpeedLimitSign;
    name: string;
    duration: number;
    distance: number;
    driving_side: DrivingSide;
    weight: number;
    mode: Mode;
    geometry: Geometry;
    ref?: string;
    destinations?: string;
}

export type DrivingSide = "right";

export interface Intersection {
    mapbox_streets_v8?: MapboxStreetsV8;
    entry: boolean[];
    bearings: number[];
    duration?: number;
    admin_index: number;
    out?: number;
    weight?: number;
    geometry_index: number;
    location: number[];
    in?: number;
    turn_weight?: number;
    turn_duration?: number;
    is_urban?: boolean;
    traffic_signal?: boolean;
    lanes?: Lane[];
    toll_collection?: TollCollection;
    classes?: ClassElement[];
}

export type ClassElement = "motorway" | "toll";

export interface Lane {
    indications: Indication[];
    valid_indication?: Indication;
    valid: boolean;
    active: boolean;
}

export type Indication = "straight";

export interface MapboxStreetsV8 {
    class: MapboxStreetsV8Class;
}

export type MapboxStreetsV8Class = "motorway" | "motorway_link" | "primary" | "primary_link" | "secondary" | "street" | "trunk" | "trunk_link";

export interface TollCollection {
    name: string;
    type: string;
}

export interface Maneuver {
    type: string;
    instruction: string;
    bearing_after: number;
    bearing_before: number;
    location: number[];
    modifier?: string;
}

export type Mode = "driving";

export type SpeedLimitSign = "vienna";

export interface Waypoint {
    distance: number;
    name: string;
    location: number[];
}

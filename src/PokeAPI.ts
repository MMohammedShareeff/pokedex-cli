export class PokeAPI {
    public static readonly baseURL = "https://pokeapi.co/api/v2";

    constructor() { }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const fullURL: string = pageURL ? pageURL : PokeAPI.baseURL + "/location-area"
        try {
            const response = await fetch(fullURL);
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }

            const result: ShallowLocations = await response.json();
            return result;
        } catch (error) {
            throw new Error(`Error fetching locations: ${(error as Error).message}`);
        }
    }

    async fetchLocation(locationName: string): Promise<Location> {
        const fullURL: string = PokeAPI.baseURL + `/location-area/${locationName}`;
        try {
            const response = await fetch(fullURL);
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }

            const result: Location = await response.json();
            return result;
        } catch (error) {
            throw new Error(`Error fetching location: ${(error as Error).message}`);
        }
    }
}

export type ShallowLocations = {
    count: number;
    next: string;
    previous: string;
    results: {
        name: string;
        url: string;
    }[];
}

export type Location = {
    encounter_method_rates: EncounterMethodRate[]
    game_index: number
    id: number
    location: LocationReference
    name: string
    names: Name[]
    pokemon_encounters: PokemonEncounter[]
}

export type EncounterMethodRate = {
    encounter_method: EncounterMethod
    version_details: VersionDetail[]
}

export type EncounterMethod = {
    name: string
    url: string
}

export type VersionDetail = {
    rate: number
    version: Version
}

export type Version = {
    name: string
    url: string
}

export type LocationReference = {
    name: string
    url: string
}

export type Name = {
    language: Language
    name: string
}

export type Language = {
    name: string
    url: string
}

export type PokemonEncounter = {
    pokemon: Pokemon
    version_details: VersionDetail2[]
}

export type Pokemon = {
    name: string
    url: string
}

export type VersionDetail2 = {
    encounter_details: EncounterDetail[]
    max_chance: number
    version: Version2
}

export type EncounterDetail = {
    chance: number
    condition_values: any[]
    max_level: number
    method: Method
    min_level: number
}

export type Method = {
    name: string
    url: string
}

export type Version2 = {
    name: string
    url: string
}


import { Cache } from "./poke-cache.js"

export class PokeAPI {
    static readonly baseURL = "https://pokeapi.co/api/v2";
    #cashe: Cache;

    constructor() {
        this.#cashe = new Cache(1000);
    }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const fullURL: string = pageURL ? pageURL : PokeAPI.baseURL + "/location-area"
        const inCashe = this.#cashe.get<ShallowLocations>(fullURL);
        if (inCashe) {
            return inCashe;
        }

        try {
            const response = await fetch(fullURL);
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }

            const result: ShallowLocations = await response.json();
            this.#cashe.add(fullURL, result);
            return result;
        } catch (error) {
            throw new Error(`Error fetching locations: ${(error as Error).message}`);
        }
    }

    async fetchLocation(locationName: string): Promise<Location> {
        const fullURL: string = PokeAPI.baseURL + `/location-area/${locationName}`;
        const inCache = this.#cashe.get<Location>(fullURL);
        if (inCache) {
            return inCache;
        }

        try {
            const response = await fetch(fullURL);
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }

            const result: Location = await response.json();
            this.#cashe.add(fullURL, result);
            return result;
        } catch (error) {
            throw new Error(`Error fetching location: ${(error as Error).message}`);
        }
    }

    async fetchPokemonDetails(pokemonName: string): Promise<PokemonDetails> {
        const fullURL = PokeAPI.baseURL + `/pokemon/${pokemonName}`;
        const inCache = this.#cashe.get<PokemonDetails>(fullURL);
        if (inCache) {
            return inCache;
        }

        try {
            const response = await fetch(fullURL);
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }

            const result: PokemonDetails = await response.json();
            this.#cashe.add(fullURL, result);
            return result;
        } catch (error) {
            throw new Error(`Error fetching Pokemon details: ${(error as Error).message}`);
        }
    }
}

export type PokemonDetails = {
    id: number;
    name: string;
    base_experience: number;
    height: number;
    weight: number;
    stats: {
        base_stat: number;
        stat: {
            name: string;
        };
    }[];
    types: {
        type: {
            name: string;
        };
    }[];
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


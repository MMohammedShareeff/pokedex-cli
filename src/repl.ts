import { State } from "./state.js"
import { getCommands } from "./state.js"

export function cleanInput(input: string): string[] {
    let lowered = input.toLowerCase()
    let trimmed = lowered.trim()
    let splitted = trimmed.split(" ")
    let filtered = splitted.filter((item) => item.length > 0);
    return filtered;
}

export async function commandExit(inState: State) {
    console.log("Closing the Pokedex... Goodbye!");
    inState.rl.close()
    return;
}

const commands = getCommands();
export async function commandHelp() {
    for (const [key, details] of Object.entries(commands)) {
        console.log(`${key}: ${details.description}`);
        console.log(`Description: ${details.description}`)
        console.log(`Usage Example: ${details.usageExample}`)
        console.log("=====================================================")
    }
}


export async function commandMap(inState: State) {
    const locations = await inState.pokeAPI.fetchLocations(inState.nextLocationURL);
    inState.nextLocationURL = locations.next ?? "";
    inState.prevLocationURL = locations.previous ?? "";
    for (const location of locations.results) {
        console.log(location.name);
    }
}

export async function commandMapb(inState: State) {
    const locations = await inState.pokeAPI.fetchLocations(inState.prevLocationURL);
    inState.nextLocationURL = locations.next ?? "";
    inState.prevLocationURL = locations.previous ?? "";
    for (const location of locations.results) {
        console.log(location.name);
    }
}

export async function commandExplore(inState: State, ...args: string[]) {
    if (args.length === 0) {
        console.log("Please provide a location area name to explore.");
        return;
    }
    const areaName = args[0];
    console.log(`Exploring ${areaName}...`);

    try {
        const locationData = await inState.pokeAPI.fetchLocation(areaName);
        console.log("Found Pokemon:");
        for (const encounter of locationData.pokemon_encounters) {
            console.log(` - ${encounter.pokemon.name}`);
        }
    } catch (err) {
        console.log(`Could not explore area: ${(err as Error).message}`);
    }
}

export async function commandCatch(inState: State, ...args: string[]) {
    if (args.length === 0) {
        console.log("Please provide a Pokemon name to catch.");
        return;
    }
    const pokemonName = args[0].toLowerCase();
    console.log(`Throwing a Pokeball at ${pokemonName}...`);

    try {
        const pokemon = await inState.pokeAPI.fetchPokemonDetails(pokemonName);
        const baseChance = 1 - (pokemon.base_experience / 300);
        const catchProbability = Math.max(0.15, Math.min(0.90, baseChance));

        const roll = Math.random();
        if (roll <= catchProbability) {
            console.log(`${pokemon.name} was caught!`);
            inState.pokedex[pokemon.name] = pokemon;
        } else {
            console.log(`${pokemon.name} escaped!`);
        }
    } catch (err) {
        console.log(`Could not find Pokemon: ${(err as Error).message}`);
    }
}

export async function commandInspect(inState: State, ...args: string[]) {
    if (args.length === 0) {
        console.log("Please provide a Pokemon name to inspect.");
        return;
    }

    const pokemonName = args[0].toLowerCase();
    const pokemon = inState.pokedex[pokemonName];

    if (!pokemon) {
        console.log("you have not caught that pokemon");
        return;
    }

    console.log(`Name: ${pokemon.name}`);
    console.log(`Height: ${pokemon.height}`);
    console.log(`Weight: ${pokemon.weight}`);

    console.log("Stats:");
    for (const pok of pokemon.stats) {
        console.log(`  -${pok.stat.name}: ${pok.base_stat}`);
    }

    console.log("Types:");
    for (const t of pokemon.types) {
        console.log(`  - ${t.type.name}`);
    }
}

export async function commandPokedex(inState: State) {
    const caughtPokemon = Object.keys(inState.pokedex);

    if (caughtPokemon.length === 0) {
        console.log("Your Pokedex is empty. Go catch some Pokemon!");
        return;
    }

    console.log("Your Pokedex:");
    for (const name of caughtPokemon) {
        console.log(` - ${name}`);
    }
}

export function startREPL(inState: State) {
    inState.rl.prompt()
    inState.rl.on("line", async (input: string) => {
        const cleaned = cleanInput(input);
        const command = cleaned[0];
        const args = cleaned.slice(1);
        const matched = inState.commands[command]
        if (matched === undefined) {
            console.log("=============\n")
            console.log("Unknown command");
            inState.rl.prompt();
        }
        else {
            try {
                console.log("=============\n")
                await matched.callback(inState, ...args);
                inState.rl.prompt();
            } catch (err) {
                console.log("=============\n")
                console.log(err);
            }
        }
    })
}

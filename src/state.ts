import type { Interface } from "readline"
import * as readline from "node:readline"
import { commandExit, commandHelp, commandMap, commandMapb, commandExplore, commandCatch, commandInspect, commandPokedex } from "./repl.js";
import { PokeAPI, PokemonDetails } from "./PokeAPI.js";

export type CLICommand = {
    name: string;
    description: string;
    usageExample: string;
    callback: (inState: State, ...args: string[]) => Promise<void>;
}

export type State = {
    rl: Interface;
    pokeAPI: PokeAPI;
    nextLocationURL: string;
    prevLocationURL: string;
    commands: Record<string, CLICommand>;
    pokedex: Record<string, PokemonDetails>;
}

export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exit the Pokedex",
            usageExample: `just write "exit"`,
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            usageExample: `just write "help"`,
            callback: commandHelp,
        },
        map: {
            name: "map",
            description: "Display the names of next 20 location areas in the Pokemon world",
            usageExample: `just write "map"`,
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Display the names of previous 20 location areas in the Pokemon world",
            usageExample: `just write "mapb"`,
            callback: commandMapb,
        },
        explore: {
            name: "explore",
            description: "Explore a specific location area to see its encountered Pokemon",
            usageExample: `write "explore location_name" (ex location name: canalave-city-area)`,
            callback: commandExplore,
        },
        catch: {
            name: "catch",
            description: "Attempt to catch a Pokemon and add it to your Pokedex",
            usageExample: `write "catch pokemon_name" (ex pokemon name: pidgey)`,
            callback: commandCatch,
        },
        inspect: {
            name: "inspect",
            description: "View details of a caught Pokemon from your Pokedex",
            usageExample: `write "inspect pokemon_name" (ex pokemon name: pidgey)`,
            callback: commandInspect,
        },
        pokedex: {
            name: "pokedex",
            description: "List all the Pokemon you have caught",
            usageExample: `just write "pokedex"`,
            callback: commandPokedex,
        }
    };
}

export function initState(): State {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "=============\nPokedex > ",
    }
    )

    const myState: State = {
        rl: rl,
        pokeAPI: new PokeAPI(),
        nextLocationURL: "",
        prevLocationURL: "",
        commands: getCommands(),
        pokedex: {}
    }
    return myState;
}
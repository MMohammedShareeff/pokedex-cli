import type { Interface } from "readline"
import * as readline from "node:readline"
import { commandExit, commandHelp, commandMap, commandMapb } from "./repl.js";
import { PokeAPI } from "./PokeAPI.js";

export type CLICommand = {
    name: string;
    description: string;
    callback: (inState: State) => Promise<void>;
}

export type State = {
    rl: Interface;
    pokeAPI: PokeAPI;
    nextLocationURL: string;
    prevLocationURL: string;
    commands: Record<string, CLICommand>;
}

export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exit the Pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        map: {
            name: "map",
            description: "Display the names of next 20 location areas in the Pokemon world",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Display the names of previous 20 location areas in the Pokemon world",
            callback: commandMapb,
        }
    };
}

export function initState(): State {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    }
    )

    const myState: State = {
        rl: rl,
        pokeAPI: new PokeAPI(),
        nextLocationURL: "",
        prevLocationURL: "",
        commands: getCommands()
    }
    return myState;
}
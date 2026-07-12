import * as readline from "node:readline"
import { State } from "./state.js"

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

export async function commandHelp(inState: State) {
    console.log("Welcome to the Pokedex!");
    console.log("Usage:\n")
    const objEntries = Object.entries(inState.commands)
    for (let i = 0; i < objEntries.length; i++) {
        const [_, commandInfo] = objEntries[i];
        console.log(`${commandInfo.name}: ${commandInfo.description}`);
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

export function startREPL(inState: State) {
    inState.rl.prompt()
    inState.rl.on("line", async (input: string) => {
        const cleaned = cleanInput(input);
        const command = cleaned[0];
        const matched = inState.commands[command]
        if (matched === undefined) {
            console.log("Unknown command");
            inState.rl.prompt();
        }
        else {
            try {
                await matched.callback(inState);
                inState.rl.prompt();
            } catch (err) {
                console.log(err);
            }
        }
    })
}

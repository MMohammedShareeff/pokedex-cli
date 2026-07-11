import { read } from "node:fs";
import { StringifyOptions } from "node:querystring";
import * as readline from "node:readline"
import { queryObjects } from "node:v8";

export function cleanInput(input: string): string[] {
    let lowered = input.toLowerCase()
    let trimmed = lowered.trim()
    let splitted = trimmed.split(" ")
    let filtered = splitted.filter((item) => item.length > 0);
    return filtered;
}

export function commandExit() {
    console.log("Closing the Pokedex... Goodbye!");
    return;
}


export function commandHelp(commands: Record<string, CLICommand>) {
    console.log("Welcome to the Pokedex!");
    console.log("Usage:\n")
    const objEntries = Object.entries(commands)
    for (let i = 0; i < objEntries.length; i++) {
        const [key, commandInfo] = objEntries[i];
        console.log(`${commandInfo.name}: ${commandInfo.description}`);
    }
}

export type CLICommand = {
    name: string;
    description: string;
    callback: (commands: Record<string, CLICommand>) => void;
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
    };
}

export function startREPL() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    })
    rl.prompt()
    rl.on("line", (input: string) => {
        const cleaned = cleanInput(input);
        const command = cleaned[0];
        const matched = getCommands()[command]
        if (matched === undefined) {
            console.log("Unknown command");
            rl.prompt();
        }
        else {
            try {
                matched.callback(getCommands());
                rl.prompt();
            } catch (err) {
                console.log(err);
            }
        }
    })
}

import { commandHelp, startREPL } from "./repl.js"
import { initState } from "./state.js"
import { State } from "./state.js"

function main() {
    const inState: State = initState();
    console.log("welcome to pokedex.\nhere is an overview of the current commands available in our app (you can redisplay it again using help command):\n")
    console.log("=====================================================")
    commandHelp();
    console.log("\n")
    startREPL(inState)
}

main();
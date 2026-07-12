import { startREPL } from "./repl.js"
import { initState } from "./state.js"
import { State } from "./state.js"

function main() {
    const inState: State = initState();
    startREPL(inState)
}

main();
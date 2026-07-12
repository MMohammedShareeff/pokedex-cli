import { startREPL } from "./repl.js"
import { initState } from "./state.js"
import { REPLServer } from "node:repl";
import { State } from "./state.js"

function main() {
    const inState: State = initState();
    startREPL(inState)
}

main();
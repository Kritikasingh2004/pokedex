import { createInterface } from "readline";
import { getCommands } from "./get_commands.js";

export function cleanInput(input: string): string[] {
    const output = input.toLowerCase().split(/\s+/).filter((word) => word !== "");
    return output;
}


export function startREPL() {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    })

    rl.prompt();

    rl.on('line', (line: string) => {
        const input = cleanInput(line);
        if (input.length === 0) {
            rl.prompt();
            return;
        }

        const commands = getCommands();
        const cmd = commands[input[0]];
        if (cmd) {
            try {
                cmd.callback(commands);
            } catch (error) {
                console.error(error);
            }
        } else {
            console.log(`Unknown command`);
        }


        rl.prompt();
    })
}
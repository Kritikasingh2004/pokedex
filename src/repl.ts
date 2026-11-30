import { createInterface } from "readline";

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

        console.log(`Your command was: ${input[0]}`);

        rl.prompt();
    })
}
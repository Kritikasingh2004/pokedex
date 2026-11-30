import { cleanInput } from "./repl.js";

import { describe, expect, test } from "vitest";

describe.each([
    {
        input: " hello world ",
        expected: ["hello", "world"],
    },
    // TODO: more test cases here
    {
        input: "   leading and trailing spaces   ",
        expected: ["leading", "and", "trailing", "spaces"],
    },
    {
        input: "multiple   spaces   between   words",
        expected: ["multiple", "spaces", "between", "words"],
    },
    {
        input: "singleword",
        expected: ["singleword"],
    },
    {
        input: "",
        expected: [],
    },
    {
        input: "HELLO world",
        expected: ["hello", "world"],
    },
    {
        input: "   mixed CASE and   spaces   ",
        expected: ["mixed", "case", "and", "spaces"],
    }
])("cleanInput($input)", ({ input, expected }) => {
    test(`Expected: ${expected}`, () => {
        const actual = cleanInput(input);

        // The `expect` and `toHaveLength` functions are from vitest
        // they will fail the test if the condition is not met
        expect(actual).toHaveLength(expected.length);
        for (const i in expected) {
            // likewise, the `toBe` function will fail the test if the values are not equal
            expect(actual[i]).toBe(expected[i]);
        }
    })
})
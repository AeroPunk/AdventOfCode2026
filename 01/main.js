import fetchInput from "../fetch-input.mjs";

const realInput = await fetchInput(2026, 1);

const testInput = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
`

const input = realInput.trim().split(/\r?\n/);

// Part 1

const IDs = {};

input.forEach(line => {
    if (IDs[line]) {
        IDs[line]++
    } else {
        IDs[line] = 1;
    }

})
const sortedIDs = Object.keys(IDs).sort((x, y) => IDs[y] - IDs[x]);

console.log('Answer Part 1:', `${+sortedIDs[0] * +sortedIDs[1] * +sortedIDs[2]}` )

// Part 2
sortedIDs.reverse() 
console.log('Answer Part 2:', `${+sortedIDs[0] * +sortedIDs[1] * +sortedIDs[2]}` )



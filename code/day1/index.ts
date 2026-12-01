const path = "data/day1/data.txt";
const file = Bun.file(path);

const text = await file.text();
const lines = text.split('\n')

let count = {} as Record<string, number>;
for (const line of lines) {
    count[line] ? count[line] += 1 : count[line] = 1
}

// convert object into an array and sort by count
const arrEntires = Object.entries(count)
const sorted = arrEntires.toSorted(([_val, num], [_val2, num2]) => num - num2)

const firstThreeVals = sorted.slice(0, 3).map(([s]) => {
    return Number(s)
}).reduce((prev, cur) => (
    prev * cur
), 1)



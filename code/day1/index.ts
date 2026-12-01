import { getLines } from '@/helpers'
const path = 'data/day1/data.txt'
const lines = await getLines(path)

let count = {} as Record<string, number>
for (const line of lines) {
    count[line] ? (count[line] += 1) : (count[line] = 1)
}

const sorted = Object.entries(count).toSorted(([_, num], [__, num2]) => num - num2)

const firstThreeVals = sorted
    .slice(0, 3)
    .map(([s]) => (Number(s)))
    .reduce((prev, cur) => prev * cur, 1)

console.log({ firstThreeVals })

import run from "aocrunner"

const parseInput = (rawInput: string) => rawInput.split("\n").map(Number);

const part1 = (rawInput: string) => {
  const mostFrequentSorted = getMostFrequentNumbers(rawInput);
  const result = mostFrequentSorted[0] * mostFrequentSorted[1] * mostFrequentSorted[2]

  return result
}

const part2 = (rawInput: string) => {
  const input = getMostFrequentNumbers(rawInput);
  const result = input[input.length - 1] * input[input.length - 2] * input[input.length - 3]

  return result
}

function getMostFrequentNumbers(rawInput: string) {
  const input = parseInput(rawInput);

  const numberFrequencyMap = new Map<number, number>();

  const numberFrequency = input.reduce((acc, curr) => {
    const num = curr;
    console.log(num);
    acc.set(num, (acc.get(num) || 0) + 1);
    return acc;
  }, numberFrequencyMap);

  const mostFrequentSorted = Array.from(numberFrequency.entries())
    .sort((a, b) => b[1] - a[1]).map(([num]) => num);
  return mostFrequentSorted;
}


run({
  part1: {
    tests: [
      {
        input: `57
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
76`,
        expected: "186276",
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: `57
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
76`,
        expected: "193050",
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false
})

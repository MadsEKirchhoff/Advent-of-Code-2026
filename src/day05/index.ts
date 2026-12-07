import run from "aocrunner"

const parseInput = (rawInput: string) => rawInput.replaceAll("[", "").replaceAll("]", "").split(" ")

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput)
  console.log(input)

  const operations = parseOperations(input)

  const uniqueNumbers = new Set<number>()

  operations.forEach((op1, i) =>
    operations.forEach((op2, j) =>
      operations.forEach((op3, k) => {
        let val = 0
        const val1 = op1(val)
        uniqueNumbers.add(val1)

        const val2 = op2(val1)
        uniqueNumbers.add(val2)

        const val3 = op3(val2)
        uniqueNumbers.add(val3)
        // console.log(val1, val2, val3, input[i], input[j], input[k])
      }),
    ),
  )
  console.log(uniqueNumbers)
  const sum = [...uniqueNumbers].reduce((acc, val) => acc + val, 0)

  return sum
}

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput)

  const operations = parseOperations(input)

  const uniqueNumbers = new Set<number>()
  uniqueNumbers.add(0)
  const queue = [0]
  uniqueNumbers.add(0)

  while (queue.length > 0) {
    const input = queue.pop()!

    operations.forEach((operation, i) => {
      const val = operation(input)

      if (!uniqueNumbers.has(val) && val < 10_000) {
        uniqueNumbers.add(val)
        queue.push(val)
      }
    })
  }

  console.log(uniqueNumbers)
  const sum = [...uniqueNumbers].reduce((acc, val) => acc + val, 0)

  return sum

  return
}

const testInput = `[9] [*9] [/2] [1->9] [oct] [bksp]`

run({
  // part1: {
  //   tests: [
  //     {
  //       input: testInput,
  //       expected: 4268,
  //     },
  //   ],
  //   solution: part1,
  // },
  part2: {
    tests: [
      {
        input: testInput,
        expected: 35332647,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
})
function parseOperations(input: string[]) {
  return input.map((str) => {
    if (str[0] === "*") return (input: number) => input * Number(str[1])
    if (str[0] === "/") return (input: number) => Math.floor(input / Number(str[1]))
    if (str === "bksp") return (input: number) => Math.floor(input / 10.0)
    if (str === "oct") return (input: number) => Number(input.toString(8))
    if (str.includes("->")) {
      return (currentNum: number) => Number((currentNum + "").replaceAll(str[0], str[3]))
    } else return (input: number) => Number(input.toString() + str)
  })
}

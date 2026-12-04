import run from "aocrunner"

const parseInput = (rawInput: string) => rawInput.split("\n")

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput)

  const result = input.reduce((acc, row) => {
    const rowDot = row.replace(/\?/g, ".")
    const uniqueLetters = [...new Set(row)].filter((letter) => letter !== "?")
    if (!uniqueLetters.length) return acc + 1
    const checkIsMatch = (instruction: string): boolean => {
      for (let j = 0; j < row.length; j += instruction.length) {
        const barcodeSlice = rowDot
          .slice(j, j + instruction.length)
          .padEnd(instruction.length, ".")
        const regEx = new RegExp(barcodeSlice)
        if (!regEx.test(instruction)) {
          return false
        }
      }
      return true
    }

    const buildString = (input: string, output: string): boolean => {
      if (!input) return checkIsMatch(output)
      const letter = input[0]
      if (letter === "?")
        return uniqueLetters.some((candiate) =>
          buildString(input.slice(1), output + candiate),
        )
      else return buildString(input.slice(1), output + letter)
    }

    for (let i = 1; i < row.length; i++) {
      const instruction = row.slice(0, i)

      const correct = buildString(instruction, "")
      if (correct) {
        return acc + instruction.length
      }
    }
    console.log(row)

    return acc + row.length
  }, 0)
  result

  return result
}

// const part2 = (rawInput: string) => {
//   const input = parseInput(rawInput)

//   return
// }

const testInput = `rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`

run({
  part1: {
    tests: [
      {
        input: testInput,
        expected: 16,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input:
          "rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r",
        expected: 16,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
})

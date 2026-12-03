import run from "aocrunner"

const parseInput = (rawInput: string) =>
  rawInput.split("\n").map((row) => [...row])

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput)

  console.log(input)
  const xMax = input[0].length
  const yMax = input.length

  let forest = 0

  for (let y = 0; y < yMax; y++)
    for (let x = 0; x < xMax; x++)
      if (input[y][x] === "#")
        for (let xRight = x + 1; xRight < yMax; xRight++)
          if (input[y][xRight] === "#") {
            const yDown = y + xRight - x
            if (
              yDown < yMax &&
              input[yDown][xRight] === "#" &&
              input[yDown][x] === "#"
            )
              forest++
          }
  return forest
}

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput)

  const xMax = input[0].length
  const yMax = input.length

  let forest = 0

  for (let y = 0; y < yMax; y++)
    for (let x = 0; x < xMax; x++)
      if (input[y][x] === "#")
        for (let yDown = y; yDown < yMax; yDown++)
          for (let xRight = x + 1; xRight < yMax; xRight++)
            if (input[yDown][xRight] === "#") {
              const xDiff = xRight - x
              const yDiff = yDown - y

              const x3 = xRight - yDiff
              const y3 = yDown + xDiff

              const x4 = x3 - xDiff
              const y4 = y3 - yDiff

              // console.log(x,y, xRight, yDown, x3, y3, x4, y4);

              if (
                [x3, x4].every((xn) => xn >= 0 && xn < xMax) &&
                [y3, y4].every((yn) => yn >= 0 && yn < yMax)
              )
                if (input[y3][x3] === "#" && input[y4][x4] === "#") forest++
            }
  return forest
}

const testInput = `#######
#######
#######
#######
#######
#######
#######`

run({
  // part1: {
  //   tests: [
  //     {
  //       input: testInput,
  //       expected: 30,
  //     },
  //   ],
  //   solution: part1,
  // },
  part2: {
    tests: [
      {
        input: testInput,
        expected: 5,
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
})

import run from "aocrunner"

const parseInput = (rawInput: string) => rawInput.split("\n").map((e) => [...e])

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput)

  const finalGrid = fillOutDeterministicGrid(input)
  console.log(finalGrid)
  let result = calculatePerformance(finalGrid)

  console.log(input.length, input[0].length)

  return result
}

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput)

  const deterministicGrid = fillOutDeterministicGrid(input)

  const maxLength = input.length
  let failure = true

  while (failure) {
    failure = false
    const copyGrid = deterministicGrid
    console.log(copyGrid, failure)

    copyGrid.forEach((row, y) => {
      row.forEach((cell, x) => {
        if (cell !== ".") return

        let connections: string[] = []

        for (const [direction, [dx, dy]] of Object.entries(directions)) {
          const nextX = x + dx
          const nextY = y + dy
          if (![nextX, nextY].every((xy) => xy >= 0 && xy < maxLength)) continue
          const towards = rerverseDirections[direction]
          const adjacentCell = copyGrid[nextY][nextX]
          const adjacentConnections = pipeConnections[adjacentCell]
          if (adjacentConnections?.includes(towards)) {
            connections.push(direction + (adjacentCell === "." ? "." : ""))
          }
        }

        if (connections.length === 2) {
          connections = connections.map((s) => s.replaceAll(".", ""))
        } else if (connections.length > 2) {
          connections = connections.filter((s) => !s.includes("."))
          connections = connections.map((s) => s.replaceAll(".", ""))
        }

        const connectionsStr = connections.sort().join(",")
        const newInstruction = connectionPipes[connectionsStr]
        if (newInstruction && newInstruction !== ".") {
          failure = true
          copyGrid[y][x] = connectionPipes[connectionsStr]
        }
      })
    })
  }

  const result = calculatePerformance(copyGrid)
  return result
}

function fillOutDeterministicGrid(input: string[][]) {
  const finalGrid = input

  const maxLength = input.length
  let dirty = true
  let ignoreDot = false
  while (!!dirty) {
    dirty = false
    console.log(finalGrid, dirty)
    finalGrid.forEach((row, y) => {
      row.forEach((cell, x) => {
        if (cell !== ".") return

        let connections: string[] = []

        for (const [direction, [dx, dy]] of Object.entries(directions)) {
          const nextX = x + dx
          const nextY = y + dy
          if (![nextX, nextY].every((xy) => xy >= 0 && xy < maxLength)) continue
          const towards = rerverseDirections[direction]
          const adjacentCell = finalGrid[nextY][nextX]
          const adjacentConnections = pipeConnections[adjacentCell]
          if (adjacentConnections?.includes(towards)) {
            connections.push(direction + (adjacentCell === "." ? "." : ""))
          }
        }

        if (connections.length === 2) {
          connections = connections.map((s) => s.replaceAll(".", ""))
        } else if (connections.length > 2) {
          connections = connections.filter((s) => !s.includes("."))
          connections = connections.map((s) => s.replaceAll(".", ""))
        }

        const connectionsStr = connections.sort().join(",")
        const newInstruction = connectionPipes[connectionsStr]
        if (newInstruction && newInstruction !== ".") {
          dirty = true
          console.log(connectionPipes[connectionsStr], x, y)
          finalGrid[y][x] = connectionPipes[connectionsStr]
        }
      })
    })
    if (!dirty && !ignoreDot) ignoreDot = true
  }
  return finalGrid
}

const directions = {
  up: [0, -1],
  right: [1, 0],
  down: [0, 1],
  left: [-1, 0],
} as const

const rerverseDirections: Record<string, string> = {
  up: "down",
  right: "left",
  down: "up",
  left: "right",
}

const pipeConnections: Record<string, string[]> = {
  "|": ["up", "down"],
  "-": ["left", "right"],
  F: ["right", "down"],
  "7": ["left", "down"],
  L: ["up", "right"],
  J: ["up", "left"],
  ".": ["up", "left", "right", "down"],
}

const connectionPipes: Record<string, string> = Object.fromEntries(
  Object.entries(pipeConnections).map(([trace, connections]) => [[...connections].sort().join(","), trace]),
)

const tracePrintTime: Record<string, number> = {
  "|": 2,
  "-": 3,
  F: 5,
  "7": 7,
  L: 11,
  J: 13,
  "#": 0,
  ".": 0,
}

const testInput = `...#..
......
F...F.
L..7..
......
...#..`

run({
  part1: {
    tests: [
      {
        input: testInput,
        expected: 50104,
      },
    ],
    solution: part1,
  },
  part2: {
    tests: [
      {
        input: testInput,
        expected: "",
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: true,
})
function calculatePerformance(finalGrid: string[][]) {
  let result = 0
  finalGrid.forEach((row, y) => {
    row.forEach((cell, x) => {
      const printFactor = 1 + y + x * 1000
      result += printFactor * tracePrintTime[cell]
    })
  })
  return result
}

import run from "aocrunner"

const parseInput = (rawInput: string) => [...rawInput]
const waypoints = "roygbv"

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput)
  const distances = getDistanceMap(waypoints)
  return calculateDistance(input, distances)
}

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput)
  const start = "r"
  const distances = getDistanceMap(waypoints)

  let sortedInput = input.sort((a, b) => distances[start][b] - distances[start][a])

  return calculateDistance(sortedInput, distances)
}

function calculateDistance(newInput: string[], distances: { [key: string]: { [key: string]: number } }) {
  let currentPosition = "r"
  const result = newInput.reduce((acc, current) => {
    const newTotal = acc + distances[currentPosition][current]
    currentPosition = current
    return newTotal
  }, 0)
  return result
}

function getDistanceMap(waypoints: string) {
  return waypoints.split("").reduce((map, thisWaypoint, i) => {
    const linearWayPoints = waypoints.slice(i + 1) + waypoints.slice(0, i + 1)

    const thisDistances = linearWayPoints.split("").reduce((wayMap, way, j) => {
      wayMap[way] = j + 1
      return wayMap
    }, {} as { [key: string]: number })

    map[thisWaypoint] = thisDistances
    return map
  }, {} as { [key: string]: { [key: string]: number } })
}

const testInput = `obbvb`

run({
  // part1: {
  //   tests: [
  //     {
  //       input: testInput,
  //       expected: 16,
  //     },
  //   ],
  //   solution: part1,
  // },
  part2: {
    tests: [
      {
        input: "rybryb",
        expected: "32",
      },
    ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
})

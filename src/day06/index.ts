import run from "aocrunner"
import process from "node:process"

const parseInput = (rawInput: string) => rawInput.split("\n")

/* const part1 = (rawInput: string) => {
  const input = parseInput(rawInput)

  const connections = new Map<string, Set<string>>()

  input.forEach((connection: string) => {
    const dash = connection.split("-")
    const from = dash[0]
    dash[1].split(",").forEach((to) => {
      if (!connections.has(from)) connections.set(from, new Set())
      if (!connections.has(to)) connections.set(to, new Set())
      connections.get(from)!.add(to)
      connections.get(to)!.add(from)
    })
  })

  const corners = [...connections].filter(([node, neighbours]) => neighbours.size === 2)
  const cornerSet = new Set(corners.map(([light]) => light))
  let width = 2
  let previous = corners[0][0]
  let current: string = corners[0][1].values().next().value!

  process.stdout.write(previous)
  while (!cornerSet.has(current)) {
    process.stdout.write("--" + current)
    width += 1
    const adjacent = connections.get(current)!
    const side = [...adjacent].find((neighbour) => neighbour !== previous && connections.get(neighbour)!.size < 4)
    previous = current
    current = side!
  }

  const halfLength = Math.floor(width / 2)
  previous = corners[0][0]
  current = corners[0][1].values().next().value!
  let middle = ""
  for (let i = 0; i < halfLength; i++) {
    middle = current
    const adjacent = connections.get(current)!
    const side = [...adjacent].find((neighbour) => neighbour !== previous && connections.get(neighbour)!.size < 4)
    previous = current
    current = side!
  }

  let currentLight: string = [...connections.get(middle)!].find((nei) => connections.get(nei)!.size === 4)!
  const middleNeighbours = [...connections.get(middle)!].filter((light) => connections.get(light)!.size < 4)
  const bannedLights = new Set<string>(middleNeighbours)
  console.log("\Center", middle, currentLight, halfLength)

  // const cef = console.log(connections)

  for (let j = 1; j < halfLength; j++) {
    const nears = connections.get(currentLight)!
    const towardsMiddle = [...nears].filter((adj) => {
      const adjacentOfAdjacent = [...connections.get(adj)!]
      const banned = adjacentOfAdjacent.some((adjadj) => bannedLights.has(adjadj))
      return !banned
    })
    console.log(currentLight, "Should be 1: " + towardsMiddle.length, nears.size, [...bannedLights].join(" - "))
    console.log()
    bannedLights.add(currentLight)
    currentLight = towardsMiddle[0]!
    for (const wallLight of nears) if (wallLight !== currentLight) bannedLights.add(wallLight)
  }

  return currentLight
} */

const red = "\x1b[31m"
const green = "\x1b[32m"
const reset = "\x1b[0m"

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput)

  const connections = new Map<string, Set<string>>()

  input.forEach((connection: string) => {
    const dash = connection.split("-")
    const from = dash[0]
    dash[1].split(",").forEach((to) => {
      if (!connections.has(from)) connections.set(from, new Set())
      if (!connections.has(to)) connections.set(to, new Set())
      connections.get(from)!.add(to)
      connections.get(to)!.add(from)
    })
  })

  const corners = [...connections].filter(([node, neighbours]) => neighbours.size === 2)
  // const cornerSet = new Set(corners.map(([light]) => light))
  let previous = corners[0][0]
  process.stdout.write(previous.padEnd(5, "-"))
  let current: string = corners[0][1].values().next().value!
  let leftStart = previous

  const sideLength = 41

  let prevNeighbourAmount = 3
  const visited = new Set<string>()
  visited.add(previous)
  let firstLine = true

  while (true) {
    while (true) {
      if (["1", "2", "3", "2026"].includes(current)) process.stdout.write("\x1b[31m")
      process.stdout.write(current.padEnd(5, "-"))
      if (["1", "2", "3", "2026"].includes(current)) process.stdout.write("\x1b[0m")

      const adjacent = connections.get(current)!

      const nextLight = [...adjacent].filter((adj) => {
        const adjacentOfAdjacent = [...connections.get(adj)!]
        const adjacentToVisited = adjacentOfAdjacent.some((adjadj) => visited.has(adjadj))
        const allowed = !visited.has(adj) && (adjacentToVisited || (connections.get(adj)!.size < 4 && firstLine))
        return allowed
      })
      visited.add(current)
      if (prevNeighbourAmount > adjacent.size) break
      prevNeighbourAmount = adjacent.size
      if (nextLight.length > 1 || !nextLight.length) {
        console.log("\nFUCK", nextLight.length, nextLight)
        console.log(visited)
        return
      }
      current = nextLight![0]
    }
    const cornerAdj = connections.get(leftStart)!
    firstLine = false
    const nextLight = [...cornerAdj].filter((adj) => !visited.has(adj))
    // console.log("\nNow: " + nextLight)
    console.log()
    if (!nextLight.length) break
    leftStart = nextLight[0]
    current = leftStart
    prevNeighbourAmount = connections.get(leftStart)!.size
  }
  return
}
// 906--1037--1391--88--1496--542--1457--478--510--1526--430--1031--216--1546--185--41--910--654--900--162--1019--1104--1062--572--673--277--1483--1416--1240--410--575--44--608--1423--1275--1129--1166--1477--567--1602
// const testInput = `7-8
// 6-9,8
// 1-4,6
// 5-7,6,2
// 9-2,4
// 3-1
// 8-3`

run({
  // part1: {
  //   tests: [
  //     {
  //       input: testInput,
  //       expected: "",
  //     },
  //   ],
  //   solution: part1,
  // },
  part2: {
    // tests: [
    //   {
    //     input: testInput,
    //   },
    // ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
})

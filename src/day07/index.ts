import run from "aocrunner"

const parseInput = (rawInput: string) => rawInput.split("\n")

const part1 = (rawInput: string) => {
  const input = parseInput(rawInput)

  const locationInstrs = input.reduce((acc, current) => {
    const [loc, instr] = current.split(" is ")
    acc[loc] ??= []
    acc[loc] = [...acc[loc], instr]
    return acc
  }, {} as { [key: string]: string[] })

  // const absolutePoints: { [key: string]: number[] }

  const computeLocation = (location: string): number[] => {
    const instrs = locationInstrs[location]
    for (const str of instrs) {
      if (str.includes("at "))
        return str
          .split("at ")[1]
          .split(",")
          .map((s) => Number(s))
      else if (str.includes("between ")) {
        const betweenPoints = str.split(/between | and /).filter(Boolean)
        const [x1, y1] = computeLocation(betweenPoints[0])
        const [x2, y2] = computeLocation(betweenPoints[1])
        // TODO: Are there culdesacs?
        // if ([x1, x2, y1, y2].every((ef) => num))
        return [(x1 + x2) / 2, (y1 + y2) / 2]
      } else if (str.includes(" from ")) {
        const split = str.split(" from ")
        const [x, y] = computeLocation(split[1])
        const [xPlus, yPlus] = split[0].split(",").map((s) => Number(s))
        return [x + xPlus, y + yPlus]
      } else throw new Error(`Not parseable ${str}`)
    }
    throw new Error(`Never returned ${location}`)
  }

  const result = computeLocation("SHOVEL")

  return result
}

const part2 = (rawInput: string) => {
  const input = parseInput(rawInput)

  const instrToLoc = new Map<string, string>()

  const locationInstrs = input.reduce((acc, current) => {
    const [loc, instr] = current.split(" is ")
    acc[loc] ??= []
    acc[loc] = [...acc[loc], instr]
    if (instrToLoc.has(instr)) {
      const existingLoc = instrToLoc.get(instr)
      acc[loc] = [...acc[loc], "0,0 from " + existingLoc]
      console.log(acc[loc])
    }
    instrToLoc.set(instr, loc)

    return acc
  }, {} as { [key: string]: string[] })

  const reverseInstructions = input.reduce((acc, current) => {
    const [loc, instr] = current.split(" is ")
    if (instr.includes("between ")) {
      const [a, b] = instr.split(/between | and /).filter(Boolean)
      acc[a] ??= []
      acc[a].push(["BETW", loc, b])
      acc[b] ??= []
      acc[b].push(["BETW", loc, a])
      return acc
    } else if (instr.includes(" from ")) {
      const [coords, newLoc] = instr.split(" from ")
      const [x, y] = coords.split(",")
      acc[newLoc] ??= []
      acc[newLoc].push(["FROM", loc, x, y])
    }

    return acc
  }, {} as { [key: string]: string[][] })

  const unknowns = new Set<string>()
  const knowns = new Map<string, number[]>()

  const computeLocation = (location: string): number[] | undefined => {
    if (knowns.has(location)) {
      // console.log("I know you " + location)
      return knowns.get(location)
    }
    const instrs = locationInstrs[location]
    // console.log("Location: " + location)
    if (unknowns.has(location)) {
      unknowns.add(location)
      return
    }
    if (instrs) {
      for (const str of instrs) {
        if (str.includes("at ")) {
          unknowns.delete(location)
          const coord = str
            .split("at ")[1]
            .split(",")
            .map((s) => Number(s))
          knowns.set(location, coord)
          return coord
        } else if (str.includes("between ")) {
          unknowns.add(location)
          const betweenPoints = str.split(/between | and /).filter(Boolean)
          const [x1, y1] = computeLocation(betweenPoints[0]) || []
          const [x2, y2] = computeLocation(betweenPoints[1]) || []

          if (![x1, x2, y1, y2].every((value) => value !== undefined)) continue
          unknowns.delete(location)
          const newCoord = [(x1 + x2) / 2, (y1 + y2) / 2]
          knowns.set(location, newCoord)

          return newCoord
        } else if (str.includes(" from ")) {
          unknowns.add(location)
          const split = str.split(" from ")
          const [x, y] = computeLocation(split[1]) || []
          const [xPlus, yPlus] = split[0].split(",").map((s) => Number(s))
          if (![x, y, xPlus, yPlus].every((value) => value !== undefined)) continue
          unknowns.delete(location)
          const newLocal = [x + xPlus, y + yPlus]
          knowns.set(location, newLocal)
          return newLocal
        } else throw new Error(`Not parseable ${str}`)
      }
    }
    if (reverseInstructions[location]) {
      // console.log("Revers: " + location, reverseInstructions[location])
      const revInstr = reverseInstructions[location]
      for (const [mode, loc, a, b] of revInstr) {
        if (mode === "BETW") {
          unknowns.add(location)
          const [locX, locY] = computeLocation(loc) || []
          const [xA, yA] = computeLocation(a) || []
          if (![xA, yA, locX, locY].every((value) => value !== undefined)) continue
          unknowns.delete(location)
          const newCoord = [2 * locX - xA, 2 * locY - yA]
          knowns.set(location, newCoord)
          // // TODO: Are there culdesacs?
          // // if ([x1, x2, y1, y2].every((ef) => num))
          return newCoord
        } /* FROM */ else {
          unknowns.add(location)
          const [x, y] = computeLocation(loc) || []
          if (![x, y].every((value) => value !== undefined)) continue

          const [xMinus, yMinus] = [Number(a), Number(b)]
          unknowns.delete(location)
          const newCoord = [x - xMinus, y - yMinus]
          knowns.set(location, newCoord)
          return newCoord
        }
      }
    }
    return
  }

  let result: number[] | undefined = []
  let knownSize = 0
  while (!result?.length) {
    result = computeLocation("X")

    const intersection = [...knowns.keys()].filter((key) => unknowns.has(key))
    // console.log("Intersection " + intersection.join(","))

    // unknowns.clear()
    if (knownSize === knowns.size) break
    knownSize = knowns.size
  }
  console.log(knowns.size, [...knowns.keys()].join(","))
  console.log("\n" + [...unknowns].join(","))

  return result
}

type Equation = {
  // Left side: coefficient × location, summed together
  terms: Map<string, number>
  result: [number, number]
}

function indexInstructions(input: string[]): Map<string, Equation[]> {
  const byLocation = new Map<string, Equation[]>()

  function addEquation(entries: [string, number][], result: [number, number]) {
    const terms = new Map<string, number>()

    for (const [location, coefficient] of entries) {
      terms.set(location, (terms.get(location) ?? 0) + coefficient)
    }

    for (const [location, coefficient] of terms) {
      if (coefficient === 0) terms.delete(location)
    }

    if (terms.size === 0) {
      if (result[0] !== 0 || result[1] !== 0) {
        throw new Error("Contradictory equation")
      }
      return
    }

    const equation = { terms, result }

    for (const location of terms.keys()) {
      if (!byLocation.has(location)) byLocation.set(location, [])
      byLocation.get(location)!.push(equation)
    }
  }

  for (const line of input) {
    const at = line.match(/^(\S+) is at ([+-]?\d+),([+-]?\d+)$/)
    if (at) {
      const [, location, x, y] = at
      addEquation([[location, 1]], [Number(x), Number(y)])
      continue
    }

    const from = line.match(/^(\S+) is ([+-]?\d+),([+-]?\d+) from (\S+)$/)
    if (from) {
      const [, location, x, y, origin] = from
      // location - origin = offset
      addEquation(
        [
          [location, 1],
          [origin, -1],
        ],
        [Number(x), Number(y)],
      )
      continue
    }

    const between = line.match(/^(\S+) is between (\S+) and (\S+)$/)
    if (between) {
      const [, location, a, b] = between
      // 2 × location - a - b = 0
      addEquation(
        [
          [location, 2],
          [a, -1],
          [b, -1],
        ],
        [0, 0],
      )
      continue
    }
  }

  return byLocation
}

const testInput = `A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B`

run({
  // part1: {
  //   tests: [
  //     {
  //       input: testInput,
  //       expected: [10185, 13797],
  //     },
  //   ],
  //   solution: part1,
  // },
  part2: {
    // tests: [
    //   {
    //     input: testInput,
    //     expected: "",
    //   },
    // ],
    solution: part2,
  },
  trimTestInputs: true,
  onlyTests: false,
})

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

          // TODO: Are there culdesacs?
          if (![x1, x2, y1, y2].every(Boolean)) continue
          unknowns.delete(location)
          const newCoord = [(x1 + x2) / 2, (y1 + y2) / 2]
          knowns.set(location, newCoord)

          return newCoord
        } else if (str.includes(" from ")) {
          unknowns.add(location)
          const split = str.split(" from ")
          const [x, y] = computeLocation(split[1]) || []
          const [xPlus, yPlus] = split[0].split(",").map((s) => Number(s))
          if (![x, y, xPlus, yPlus].every(Boolean)) continue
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
          if (![xA, yA, locX, locY].every(Boolean)) continue
          unknowns.delete(location)
          const newCoord = [locX - xA + locX, locY - yA - locY]
          knowns.set(location, newCoord)
          // // TODO: Are there culdesacs?
          // // if ([x1, x2, y1, y2].every((ef) => num))
          return newCoord
        } /* FROM */ else {
          unknowns.add(location)
          const [x, y] = computeLocation(loc) || []
          if (![x, y].every(Boolean)) continue

          const [xMinus, yMinus] = [Number(a), Number(b)]
          unknowns.delete(location)
          const newCoord = [xMinus - x, yMinus - y]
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

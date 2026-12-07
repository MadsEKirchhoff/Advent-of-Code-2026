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

  const locationInstrs = input.reduce((acc, current) => {
    const [loc, instr] = current.split(" is ")
    acc[loc] ??= []
    acc[loc] = [...acc[loc], instr]
    return acc
  }, {} as { [key: string]: string[] })

  const reverseInstructions = input.reduce((acc, current) => {
    const [loc, instr] = current.split(" is ")
    if (instr.includes("between ")) {
      const [a, b] = instr.split(/between | and /).filter(Boolean)
      acc[a] ??= []
      acc[a].push(["BETW", loc, b])
      acc[b] ??= []
      acc[b].push(["BETW", loc])
      return acc
    } else if (instr.includes(" from ")) {
      const [coords, newLoc] = instr.split(" from ")
      acc[newLoc] ??= []
      acc[newLoc].push(["FROM", loc, coords[0], coords[1]])
    }

    return acc
  }, {} as { [key: string]: string[][] })

  const unknowns = new Set()

  const computeLocation = (location: string): number[] => {
    const instrs = locationInstrs[location]
    console.log(location)
    if (instrs)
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
    else {
      const revInstr = reverseInstructions[location]
      for (const [mode, loc, a, b] of revInstr) {
        if (mode === "BETW") {
          const [locX, locY] = computeLocation(loc)
          const [xA, yA] = computeLocation(a)

          // // TODO: Are there culdesacs?
          // // if ([x1, x2, y1, y2].every((ef) => num))
          return [locX - xA + locX, locY - yA - locY]
        } /* FROM */ else {
          const [x, y] = computeLocation(loc)
          const [xMinus, yMinus] = [Number(a), Number(b)]
          return [xMinus - y, yMinus - y]
        }
      }
      throw new Error("No more instructions at all")
    }
  }

  const result = computeLocation("X")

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

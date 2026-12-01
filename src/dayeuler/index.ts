import run from "aocrunner"

const parseInput = (rawInput: string) => rawInput

const part1 = (rawInput: string) => {

//   const input = [...Array(946001).keys()];

//   const squares = input.map(number => BigInt(number)*BigInt(number)).filter(number => number % 2n === 1n)

// console.log(squares);

//   const sum = squares.reduce((acc, curr) => acc+curr,0n)
// console.log( input.slice(0,3) )
// // 141098422666604740
// // 141099317584401001
//   return sum.toString()

  const input = [...Array(1000).keys()]
  const newLocal = input.filter(num => num % 3 === 0 || num % 5 === 0)
  const result = newLocal.reduce((acc,curr) => acc + curr, 0)
  console.log(newLocal, result);
  return result 

/* 433165 */
}


run({
  part1: {
    tests: [
      {
        input: ``,
        expected: "",
      },
    ],
    solution: part1,
  },
  // part2: {
  //   tests: [
  //      {
  //        input: ``,
  //        expected: "",
  //      },
  //   ],
  //   solution: part2,
  // },
  trimTestInputs: true,
  onlyTests: true,
})

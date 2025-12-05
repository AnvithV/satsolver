declare module 'logic-solver' {
  export type Formula = any;

  export class Solution {
    getTrueVars(): string[];
  }

  export class Solver {
    require(formula: Formula): void;
    solve(): Solution | null;
  }

  export function or(...args: Formula[]): Formula;
  export function not(arg: string | Formula): Formula;
  export function exactlyOne(...args: Formula[]): Formula;

  const Logic: {
    Solver: typeof Solver;
    or: typeof or;
    not: typeof not;
    exactlyOne: typeof exactlyOne;
  };

  export = Logic;
}


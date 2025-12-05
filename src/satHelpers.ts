import Logic from 'logic-solver';

export type Variable = string; // plain symbol name, e.g. "X" or "C0_P1"
export type Literal = string; // Variable for positive, prefix "-" or "~" for negation
export type Clause = Literal[]; // disjunction of literals
export type CNF = Clause[]; // conjunction of clauses

const isNegated = (lit: Literal): boolean => lit.startsWith('-') || lit.startsWith('~');
const stripNegation = (lit: Literal): Variable => (isNegated(lit) ? lit.slice(1) : lit);

export const negate = (variable: Variable): Literal => `-${variable}`;

export function atLeastOne(vars: Variable[]): Clause[] {
  return [vars];
}

export function atMostOne(vars: Variable[]): Clause[] {
  const clauses: Clause[] = [];
  for (let i = 0; i < vars.length; i += 1) {
    for (let j = i + 1; j < vars.length; j += 1) {
      clauses.push([negate(vars[i]), negate(vars[j])]);
    }
  }
  return clauses;
}

export function exactlyOne(vars: Variable[]): Clause[] {
  return [...atLeastOne(vars), ...atMostOne(vars)];
}

const literalToFormula = (lit: Literal): Logic.Formula => {
  if (isNegated(lit)) {
    return Logic.not(stripNegation(lit));
  }
  return lit;
};

/**
 * Solve a CNF with logic-solver and return the set of variables assigned true.
 */
export function solveCNF(cnf: CNF): Set<Variable> | null {
  const solver = new Logic.Solver();
  cnf.forEach((clause) => {
    solver.require(Logic.or(...clause.map(literalToFormula)));
  });
  const solution = solver.solve();
  if (!solution) return null;
  return new Set(solution.getTrueVars());
}


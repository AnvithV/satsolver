import {
  CNF,
  Variable,
  Clause,
  exactlyOne,
  negate,
  solveCNF,
} from './satHelpers';

const CHILDREN = [0, 1, 2, 3];
const PETS = [0, 1, 2, 3];

const varName = (child: number, pet: number): Variable => `C${child}_P${pet}`;

const addExactlyOnePerChild = (): CNF =>
  CHILDREN.flatMap((child) => {
    const vars = PETS.map((pet) => varName(child, pet));
    return exactlyOne(vars);
  });

const addExactlyOnePerPet = (): CNF =>
  PETS.flatMap((pet) => {
    const vars = CHILDREN.map((child) => varName(child, pet));
    return exactlyOne(vars);
  });

const addClues = (): CNF => {
  const clauses: CNF = [];
  // Child 0 does not have pet 0 or pet 2
  clauses.push([negate(varName(0, 0))]);
  clauses.push([negate(varName(0, 2))]);
  // Child 1 does not have pet 1
  clauses.push([negate(varName(1, 1))]);
  // Child 2 has pet 0 or pet 1
  clauses.push([varName(2, 0), varName(2, 1)]);
  // Child 3 has pet 2
  clauses.push([varName(3, 2)]);
  // Child 1 has pet 3 or pet 0
  clauses.push([varName(1, 3), varName(1, 0)]);
  // If child 2 has pet 1 then child 1 has pet 3
  clauses.push([negate(varName(2, 1)), varName(1, 3)]);
  return clauses;
};

const buildChildrenPetsCNF = (): CNF => [
  ...addExactlyOnePerChild(),
  ...addExactlyOnePerPet(),
  ...addClues(),
];

export function solveChildrenPets(): { [childIndex: number]: number } | null {
  const cnf = buildChildrenPetsCNF();
  const trueVars = solveCNF(cnf);
  if (!trueVars) return null;

  const assignment: { [childIndex: number]: number } = {};
  CHILDREN.forEach((child) => {
    PETS.forEach((pet) => {
      if (trueVars.has(varName(child, pet))) {
        assignment[child] = pet;
      }
    });
  });

  return assignment;
}


import { CNF, Variable, exactlyOne, solveCNF } from './satHelpers';

export type SudokuGrid = string[]; // 9 strings, each length 9; '.' or '0' for blanks

const SIZE = 9;
const DIGITS = Array.from({ length: SIZE }, (_, i) => i + 1);

const varName = (row: number, col: number, digit: number): Variable =>
  `R${row}C${col}D${digit}`;

const buildCellConstraints = (): CNF => {
  const clauses: CNF = [];
  for (let r = 1; r <= SIZE; r += 1) {
    for (let c = 1; c <= SIZE; c += 1) {
      const vars = DIGITS.map((d) => varName(r, c, d));
      clauses.push(...exactlyOne(vars));
    }
  }
  return clauses;
};

const buildRowConstraints = (): CNF => {
  const clauses: CNF = [];
  for (let r = 1; r <= SIZE; r += 1) {
    for (const d of DIGITS) {
      const vars = Array.from({ length: SIZE }, (_, c) => varName(r, c + 1, d));
      clauses.push(...exactlyOne(vars));
    }
  }
  return clauses;
};

const buildColumnConstraints = (): CNF => {
  const clauses: CNF = [];
  for (let c = 1; c <= SIZE; c += 1) {
    for (const d of DIGITS) {
      const vars = Array.from({ length: SIZE }, (_, r) => varName(r + 1, c, d));
      clauses.push(...exactlyOne(vars));
    }
  }
  return clauses;
};

const buildBlockConstraints = (): CNF => {
  const clauses: CNF = [];
  for (let br = 0; br < 3; br += 1) {
    for (let bc = 0; bc < 3; bc += 1) {
      for (const d of DIGITS) {
        const vars: Variable[] = [];
        for (let r = 1; r <= 3; r += 1) {
          for (let c = 1; c <= 3; c += 1) {
            vars.push(varName(br * 3 + r, bc * 3 + c, d));
          }
        }
        clauses.push(...exactlyOne(vars));
      }
    }
  }
  return clauses;
};

const buildClueConstraints = (grid: SudokuGrid): CNF => {
  const clauses: CNF = [];
  for (let r = 0; r < SIZE; r += 1) {
    for (let c = 0; c < SIZE; c += 1) {
      const ch = grid[r][c];
      if (ch !== '.' && ch !== '0') {
        const digit = Number(ch);
        clauses.push([varName(r + 1, c + 1, digit)]);
      }
    }
  }
  return clauses;
};

const buildSudokuCNF = (grid: SudokuGrid): CNF => [
  ...buildCellConstraints(),
  ...buildRowConstraints(),
  ...buildColumnConstraints(),
  ...buildBlockConstraints(),
  ...buildClueConstraints(grid),
];

const validateGrid = (grid: SudokuGrid): void => {
  if (grid.length !== SIZE || grid.some((row) => row.length !== SIZE)) {
    throw new Error('Sudoku grid must be 9 rows of 9 characters.');
  }
};

export function solveSudoku(grid: SudokuGrid): SudokuGrid | null {
  validateGrid(grid);
  const cnf = buildSudokuCNF(grid);
  const trueVars = solveCNF(cnf);
  if (!trueVars) return null;

  const solved: SudokuGrid = [];
  for (let r = 1; r <= SIZE; r += 1) {
    let row = '';
    for (let c = 1; c <= SIZE; c += 1) {
      const digit = DIGITS.find((d) => trueVars.has(varName(r, c, d)));
      if (!digit) {
        // Should not happen if encoding is correct
        return null;
      }
      row += digit.toString();
    }
    solved.push(row);
  }
  return solved;
}


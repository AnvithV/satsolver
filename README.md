# SAT examples: children & pets + Sudoku

This small TypeScript/Node project demonstrates SAT encodings for a logic puzzle and a 9×9 Sudoku using the [`logic-solver`](https://www.npmjs.com/package/logic-solver) library (used instead of `sat-solver-js` for a straightforward CNF API).

## Install & run

```bash
npm install
npm run start
```

The `start` script runs both solvers and prints their solutions.

## CNF helper

- Variables are plain strings (e.g., `C0_P1` or `R1C2D3`).
- A literal is the variable or the same name prefixed with `-`/`~` for negation.
- `Clause = Literal[]` (disjunction), `CNF = Clause[]` (conjunction).
- Helpers `atLeastOne`, `atMostOne`, and `exactlyOne` generate standard SAT constraints (at most one is pairwise negative clauses). `solveCNF` converts clauses to `logic-solver` formulas and returns the set of variables set to true.

## Children & pets puzzle

- Variables `C{i}_P{j}` mean *child i owns pet j* for children 0..3 and pets 0..3.
- Constraints:
  - Each child owns exactly one pet (row `exactlyOne`).
  - Each pet is owned by exactly one child (column `exactlyOne`).
  - Clues (hard-coded):
    - Child 0 does not have pet 0 or pet 2.
    - Child 1 does not have pet 1.
    - Child 2 has pet 0 or pet 1.
    - Child 3 has pet 2.
    - Child 1 has pet 3 or pet 0.
    - If child 2 has pet 1 then child 1 has pet 3.
- Solution mapping is decoded from the satisfying assignment.

Example output:

```
Children & Pets solution:
Child 0 -> Pet 1
Child 1 -> Pet 3
Child 2 -> Pet 0
Child 3 -> Pet 2
```

## Sudoku encoding

- Variables `R{r}C{c}D{d}` for row `r` (1..9), column `c` (1..9), digit `d` (1..9).
- Constraints via `exactlyOne`:
  - **Cell**: each cell gets exactly one digit.
  - **Row**: for each row/digit, that digit appears in exactly one column.
  - **Column**: for each column/digit, that digit appears in exactly one row.
  - **Block**: for each 3×3 block/digit, that digit appears in exactly one cell of the block.
- Givens: unit clauses for provided digits (input uses `.` or `0` for blanks).
- The solver returns a fully filled grid or `null` if unsatisfiable.

Example run (puzzle + solution):

```
Sudoku input:
53..7....
6..195...
.98....6.
8...6...3
4..8.3..1
7...2...6
.6....28.
...419..5
....8..79

Sudoku solution:
534678912
672195348
198342567
859761423
426853791
713924856
961537284
287419635
345286179
```


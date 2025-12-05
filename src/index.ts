import { solveChildrenPets } from './childrenPets';
import { solveSudoku, SudokuGrid } from './sudoku';

const printChildrenPets = (): void => {
  const solution = solveChildrenPets();
  if (!solution) {
    console.log('Children & Pets puzzle is unsatisfiable.');
    return;
  }
  console.log('Children & Pets solution:');
  Object.entries(solution)
    .sort(([a], [b]) => Number(a) - Number(b))
    .forEach(([child, pet]) => {
      console.log(`Child ${child} -> Pet ${pet}`);
    });
  console.log('');
};

const printSudoku = (): void => {
  const puzzle: SudokuGrid = [
    '53..7....',
    '6..195...',
    '.98....6.',
    '8...6...3',
    '4..8.3..1',
    '7...2...6',
    '.6....28.',
    '...419..5',
    '....8..79',
  ];

  console.log('Sudoku input:');
  puzzle.forEach((row) => console.log(row));

  const solved = solveSudoku(puzzle);
  if (!solved) {
    console.log('Sudoku puzzle is unsatisfiable.');
    return;
  }

  console.log('\nSudoku solution:');
  solved.forEach((row) => console.log(row));
};

const main = (): void => {
  printChildrenPets();
  printSudoku();
};

main();


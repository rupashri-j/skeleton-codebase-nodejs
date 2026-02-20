// src/cli/menu.js
import inquirer from 'inquirer';
import chalk from 'chalk';
import { recordWorkout, listWorkouts, viewScores } from '../services/workoutService.js';

export const mainMenu = async () => {
  console.log(chalk.blue.bold('\n=== Workout Tracker ==='));
  console.log('1. Record Workout');
  console.log('2. List Workouts');
  console.log('3. View Scores');
  console.log('4. Exit');

  const { choice } = await inquirer.prompt([
    {
      type: 'input',
      name: 'choice',
      message: 'Enter option number:',
      validate: input => {
        const validOptions = ['1', '2', '3', '4'];
        return validOptions.includes(input.trim()) ? true : 'Please enter 1, 2, 3, or 4';
      }
    }
  ]);

  switch (choice.trim()) {
    case '1':
      await recordWorkout();
      break;
    case '2':
      await listWorkouts();
      break;
    case '3':
      await viewScores();
      break;
    case '4':
      console.log(chalk.green('Goodbye!'));
      process.exit(0);
  }

  await mainMenu();
};
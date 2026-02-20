// src/services/workoutService.js
import inquirer from 'inquirer';
import chalk from 'chalk';
import { WorkoutRepository } from '../repositiories/repository.js';
import { Workout } from '../models/workout.js';
import {
    validateCustomerId,
    validateDate,
    validateTime,
    validateDuration,
    validateDistance
} from '../utils/validators.js';

const repo = new WorkoutRepository();

export const recordWorkout = async () => {
  // Show numbered workout type menu
  console.log(chalk.blue('\nWorkout Types:'));
  console.log('1. Walking');
  console.log('2. Cycling');
  console.log('3. Running');
  console.log('4. Yoga');
  console.log('5. Strength-Training');

  const { typeChoice } = await inquirer.prompt([
    {
      type: 'input',
      name: 'typeChoice',
      message: 'Enter workout type number:',
      validate: input => ['1','2','3','4','5'].includes(input.trim()) ? true : 'Enter 1-5'
    }
  ]);

  const typeMap = {
    '1': 'walking',
    '2': 'cycling',
    '3': 'running',
    '4': 'yoga',
    '5': 'strength-training'
  };
  const type = typeMap[typeChoice.trim()];

  // Common questions
  const { customerId, date, time, duration } = await inquirer.prompt([
    {
      type: 'input',
      name: 'customerId',
      message: 'Enter Customer ID:',
      validate: validateCustomerId
    },
    {
      type: 'input',
      name: 'date',
      message: 'Enter date (YYYY-MM-DD):',
      default: new Date().toISOString().split('T')[0],
      validate: validateDate
    },
    {
      type: 'input',
      name: 'time',
      message: 'Enter time (HH:MM):',
      validate: validateTime
    },
    {
      type: 'input',
      name: 'duration',
      message: 'Enter duration (minutes):',
      validate: validateDuration
    }
  ]);

  let distance = null;
  let category = 'time';

  // Only ask for distance if workout is distance-based
  if (['walking', 'cycling', 'running'].includes(type)) {
    const { dist } = await inquirer.prompt([
      {
        type: 'input',
        name: 'dist',
        message: 'Enter distance (metres):',
        validate: validateDistance
      }
    ]);
    distance = parseInt(dist);
    category = 'distance';
  }

  const workout = new Workout(
    customerId,
    type,
    date,
    time,
    parseInt(duration),
    distance,
    category
  );

  await repo.save(workout);
  console.log(chalk.green('\nWorkout recorded successfully!'));
};



export const listWorkouts = async () => {
  const { customerId } = await inquirer.prompt([
    {
      type: 'input',
      name: 'customerId',
      message: 'Enter Customer ID:',
      validate: validateCustomerId
    }
  ]);

  const workoutData = await repo.fetch(customerId);

  if (workoutData.length === 0) {
    console.log(chalk.yellow('\nNo workouts found for this customer!'));
    return;
  }

  console.log(chalk.blue.bold('\n=== Your Workouts ==='));
  workoutData.forEach(data => {
    const w = Workout.fromJSON(data);

    console.log(chalk.cyan(`\nType: ${w.type}`));
    console.log(`Date: ${w.date}`);
    console.log(`Time: ${w.time}`);
    console.log(`Duration: ${w.duration} minutes`);

    if (w.category === 'distance') {
      console.log(`Distance: ${w.distance} metres`);
      console.log(chalk.gray(`Average Speed: ${w.averageSpeed.toFixed(2)} metres/minute`));
    } else {
      console.log(chalk.gray('Time-based workout (no distance logged)'));
    }

    console.log(chalk.magenta(`Score: ${w.score.toFixed(2)}`));
  });
};

export const viewScores = async () => {
    const { customerId } = await inquirer.prompt([
        {
            type: 'input',
            name: 'customerId',
            message: 'Enter Customer ID:',
            validate: validateCustomerId
        }
    ]);

    const workoutData = await repo.fetch(customerId);

    if (workoutData.length === 0) {
        console.log(chalk.yellow('\nNo workouts found for this customer!'));
        return;
    }

    console.log(chalk.blue.bold('\n=== Workout Scores ==='));
    let totalScore = 0;

    workoutData.forEach(data => {
        const w = Workout.fromJSON(data);
        console.log(chalk.cyan(`\nType: ${w.type}`));
        console.log(`Date: ${w.date}`);
        console.log(`Duration: ${w.duration} minutes`);
        if (w.category === 'distance') {
            console.log(`Distance: ${w.distance} metres`);
        }
        console.log(chalk.magenta(`Score: ${w.score.toFixed(2)}`));
        totalScore += w.score;
    });

    console.log(chalk.green.bold(`\nTotal Score: ${totalScore.toFixed(2)}`));
};
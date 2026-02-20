// src/repository/workoutRepository.js
import fs from 'fs/promises';
import path from 'path';
//import { RepositoryInterface } from '../interfaces/repositoryInterface';

const FILENAME = path.resolve('data', 'workouts.json');

export class WorkoutRepository  {
    async _readFile() {
        try {
            const data = await fs.readFile(FILENAME, 'utf8');
            return JSON.parse(data);
        } catch {
            return [];
        }
    }

    async _writeFile(workouts) {
        await fs.writeFile(FILENAME, JSON.stringify(workouts, null, 2));
    }

    async save(workout) {
        const workouts = await this._readFile();
        workouts.push(workout);
        await this._writeFile(workouts);
    }

    async fetch(customerId) {
        const workouts = await this._readFile();
        return workouts.filter(w => w.customerId === customerId);
    }
}
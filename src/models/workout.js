// src/models/workout.js
export class Workout {
    constructor(customerId, type, date, time, duration, distance = null, category = 'distance') {
        this.customerId = customerId;
        this.type = type;
        this.date = date;       // YYYY-MM-DD
        this.time = time;       // HH:MM
        this.duration = duration; // minutes
        this.distance = distance; // metres (optional)
        this.category = category; // 'distance' or 'time'
    }

    get averageSpeed() {
        if (this.category !== 'distance' || this.duration === 0) return null;
        return this.distance / this.duration;
    }

    get score() {
        const typeFactors = {
            walking: 2,
            cycling: 4,
            running: 6,
            yoga: 2,
            'strength-training': 3
        };

        const factor = typeFactors[this.type] || 1;

        if (this.category === 'time') {
            return factor * this.duration;
        }

        if (this.category === 'distance' && this.duration > 0) {
            return factor * (this.distance / this.duration);
        }

        return 0;
    }

    static fromJSON(json) {
        return new Workout(
            json.customerId,
            json.type,
            json.date,
            json.time,
            json.duration,
            json.distance,
            json.category
        );
    }
}
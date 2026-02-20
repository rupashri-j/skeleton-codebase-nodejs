
import { parse, isValid } from 'date-fns';

export const validateCustomerId = input =>
    input.trim() !== '' ? true : 'Customer ID is required';

export const validateDate = input => {
    const parsedDate = parse(input, 'yyyy-MM-dd', new Date());
    return isValid(parsedDate) ? true : 'Invalid date format! Use YYYY-MM-DD';
};

export const validateTime = input => {
    const parsedTime = parse(input, 'HH:mm', new Date());
    return isValid(parsedTime) ? true : 'Invalid time format! Use HH:MM';
};

export const validateDuration = input =>
    !isNaN(input) && parseInt(input) > 0 ? true : 'Invalid duration!';

export const validateDistance = input =>
    !isNaN(input) && parseInt(input) > 0 ? true : 'Invalid distance!';
import { getDateKey } from './dates.js';

const KEY_PREFIX = 'babysit_hours_';

function buildKey(key) {
	return KEY_PREFIX + key;
}

function loadData(key) {
	const data = localStorage.getItem(buildKey(key));
	return data ? JSON.parse(data) : null;
}

function saveData(key, value) {
	localStorage.setItem(buildKey(key), JSON.stringify(value));
}

/**
 * @param {Date} date
 * @return {import('./types.js').MonthData}
 */
export function loadDataForMonth(date) {
	const key = getDateKey(date);
	const data = loadData(key);
	return data || {};
}

/**
 * @param {number} wage
 * @param {Date} date
 */
export function setHourlyWage(wage, date) {
	const data = loadDataForMonth(date);
	data.wage = wage;
	saveData(getDateKey(date), data);
}

export function getHourlyWage(date = new Date()) {
	const data = loadDataForMonth(date);
	return data.wage ?? 0;
}

/**
 *
 * @param {import('./types.js').WorkingDay} workDay
 */
export function addWorkDay(workDay) {
	const date = new Date(workDay.date);
	const data = loadDataForMonth(date);

	data.days = data.days || [];
	data.days.push(workDay);
	data.days.sort((a, b) => a.date.localeCompare(b.date));

	data.totalHours = data.totalHours || 0;
	data.totalHours += workDay.hours;

	saveData(getDateKey(date), data);
}

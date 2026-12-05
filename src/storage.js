/**
 * @typedef {Object} MonthData
 * @property {number} wage
 * @property {WorkingDay[]} days
 * @property {number} totalHours
 * @property {Expense[]} expenses
 *
 */

/**
 * @typedef {Object} WorkingDay
 * @property {string} day
 * @property {string} date
 * @property {number} hours
 */

/**
 * @typedef {Object} Expense
 * @property {string} description
 * @property {string} date
 * @property {number} cost
 */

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
 * @return {MonthData}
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

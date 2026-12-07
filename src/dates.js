const WORKING_DAYS_MAP = {
	1: 'ראשון',
	2: 'שני',
	3: 'שלישי',
	4: 'רביעי',
	5: 'חמישי',
	6: 'שישי',
	7: 'שבת',
};

/**
 * @param {Date} date
 */
export function getDateKey(date) {
	return `${date.getMonth() + 1}-${date.getFullYear()}`;
}

/**
 * @param {string} workDate
 */
export function getWorkDayName(workDate) {
	const workDay = new Date(workDate).getDay() + 1;
	return WORKING_DAYS_MAP[workDay] || 'Invalid day';
}

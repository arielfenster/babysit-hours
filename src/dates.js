/**
 * @param {Date} date
 */
export function getDateKey(date) {
	return `${date.getMonth() + 1}-${date.getFullYear()}`;
}

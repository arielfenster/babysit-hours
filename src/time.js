/**
 * @param {import('./types.js').TimeString} timeString
 */
export function parseTimeString(timeString) {
	const [hours, minutes] = timeString.split(':').map(Number);
	return { hours, minutes };
}

/**
 * @param {import('./types.js').TimeString} timeString1
 * @param {import('./types.js').TimeString} timeString2
 */
export function calculateDifferenceBetweenTimes(timeString1, timeString2) {
	const { hours: hours1, minutes: minutes1 } = parseTimeString(timeString1);
	const { hours: hours2, minutes: minutes2 } = parseTimeString(timeString2);

	const totalMinutes1 = hours1 * 60 + minutes1;
	const totalMinutes2 = hours2 * 60 + minutes2;

	const differenceInMinutes = Math.abs(totalMinutes1 - totalMinutes2);

	return differenceInMinutes / 60;
}

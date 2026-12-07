import { getWorkDayName } from '../dates.js';
import { addWorkDay } from '../storage.js';
import { calculateDifferenceBetweenTimes } from '../time.js';
import { openDialog, closeDialog } from './utils.js';

/** @type HTMLDialogElement */
const dialog = document.getElementById('work-day-dialog');

document.getElementById('add-work-day-button').addEventListener('click', () => openDialog(dialog));

/** @type HTMLInputElement */
const dateInput = document.getElementById('date-input');

/** @type HTMLInputElement */
const startTimeInput = document.getElementById('start-time-input');

/** @type HTMLInputElement */
const endTimeInput = document.getElementById('end-time-input');

/** @type HTMLSpanElement */
const errorText = document.getElementById('work-day-error-text');

document.getElementById('save-working-day-button').addEventListener('click', (event) => {
	event.preventDefault();

	const startTime = startTimeInput.value;
	const endTime = endTimeInput.value;

	if (!startTime || !endTime) {
		errorText.textContent = 'יש להזין שעת התחלה ושעת סיום';
		errorText.classList.remove('hidden');
		return;
	}

	if (startTime >= endTime) {
		errorText.textContent = 'שעת הסיום חייבת להיות אחרי שעת ההתחלה';
		errorText.classList.remove('hidden');
		return;
	}

	const workDate = dateInput.value;
	const day = getWorkDayName(workDate);
	const hours = calculateDifferenceBetweenTimes(startTime, endTime);

	/** @type {import('../types.js').WorkingDay} */
	const workDay = {
		day,
		date: workDate,
		startTime,
		endTime,
		hours,
	};

	addWorkDay(workDay);

	closeWorkDayDialog();
});

document.getElementById('close-work-day-dialog-button').addEventListener('click', (event) => {
	event.preventDefault();
	closeWorkDayDialog();
});

function closeWorkDayDialog() {
	errorText.classList.add('hidden');
	dateInput.value = '';
	startTimeInput.value = '';
	endTimeInput.value = '';
	closeDialog(dialog);
}

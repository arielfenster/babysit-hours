import { getHourlyWage, setHourlyWage } from '../storage.js';
import { openDialog, closeDialog } from './utils.js';

/** @type HTMLDialogElement */
const dialog = document.getElementById('settings-dialog');
const wageInput = document.getElementById('wage-input');
wageInput.value = getHourlyWage(new Date());

const openDialogButton = document.getElementById('settings-dialog-button');
openDialogButton.addEventListener('click', () => openDialog(dialog));

const saveWageButton = document.getElementById('save-wage-button');
saveWageButton.addEventListener('click', (event) => {
	event.preventDefault();

	const wage = parseFloat(wageInput.value);
	setHourlyWage(wage, new Date());

	closeDialog(dialog);
});

const closeDialogButton = document.getElementById('close-settings-dialog-button');
closeDialogButton.addEventListener('click', (event) => {
	event.preventDefault();
	closeDialog(dialog);
});

import { getHourlyWage, setHourlyWage } from '../storage.js';

const mainView = document.getElementById('main-view');

/** @type HTMLDialogElement */
const dialog = document.getElementById('settings-dialog');
const wageInput = document.getElementById('wage-input');
wageInput.value = getHourlyWage(new Date());

const openSettingsDialogButton = document.getElementById('settings-dialog-button');
openSettingsDialogButton.addEventListener('click', openDialog);

const saveWageButton = document.getElementById('save-wage-button');
saveWageButton.addEventListener('click', (event) => {
	event.preventDefault();

	const wage = parseFloat(wageInput.value);
	setHourlyWage(wage, new Date());

	closeDialog();
});

const closeSettingsDialogButton = document.getElementById('close-settings-dialog');
closeSettingsDialogButton.addEventListener('click', (event) => {
	event.preventDefault();
	closeDialog();
});

function openDialog() {
	dialog.showModal();
	mainView.style.visibility = 'hidden';
}

function closeDialog() {
	dialog.close();
	mainView.style.visibility = 'visible';
}

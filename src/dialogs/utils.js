const mainView = document.getElementById('main-view');

export function openDialog(dialog) {
	dialog.showModal();
	mainView.style.visibility = 'hidden';
}

export function closeDialog(dialog) {
	dialog.close();
	mainView.style.visibility = 'visible';
}

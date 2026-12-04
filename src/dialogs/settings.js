/** @type HTMLDialogElement */
const dialog = document.getElementById('settings-dialog');

console.log(dialog);
dialog.showModal();
const mainView = document.getElementById('main-view');
// const mainView = document.getElementsByTagName('main')[0];
mainView.style.visibility = 'hidden';

// setTimeout(() => {
// 	mainView.style.visibility = 'visible';
// 	dialog.close();
// 	// dialog.hidden = true;

// 	setTimeout(() => {
// 		dialog.showModal();
// 	}, 1000);
// }, 1000);

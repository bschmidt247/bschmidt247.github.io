// Get the canvas 
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

let width =
    (canvas.width =
        canvas.parentElement.clientWidth);

let height =
    (canvas.height =
        canvas.parentElement.clientHeight);
window.addEventListener("resize", () => {

    width =
        (canvas.width =
            canvas.parentElement.clientWidth);

    height =
        (canvas.height =
            canvas.parentElement.clientHeight);

});

// phone display 
const display = document.getElementById('phoneDisplay');
const dialButton = document.getElementById('dialButton');


let phoneNumber = '';

// Dial button

dialButton.addEventListener('click', () => {

    phoneNumber = '';
    display.textContent = 'Enter Number...';

});

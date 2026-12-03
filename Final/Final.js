
const display = document.getElementById('phoneDisplay');
const numberButtons = document.querySelectorAll('.ball');
const dialButton = document.getElementById('dialButton');

let phoneNumber = '';

numberButtons.forEach(button => {
    button.addEventListener('click', () => {

        if (display.textContent === 'Enter Number...') {
            phoneNumber = '';
            display.textContent = '';
        }

        phoneNumber += button.dataset.number;
        display.textContent = phoneNumber;
    });
});

dialButton.addEventListener('click', () => {

    phoneNumber = '';
    display.textContent = 'Enter Number...';

});
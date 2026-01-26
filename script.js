function handleSubmitForm(event){
    const firstName = document.getElementById('first_name').value;
    const message = document.createElement('message');

    message.textContent = `Thank you ${firstName}. We will contact you soon.`;
    message.style.color = 'green';
    message.style.fontSize = '18px';

    const form = document.querySelector('form');
    form.appendChild(message)
}

function changeTitleColor() {
    const title = document.querySelector('h1')

    title.style.color = 'blue';
}

const form = document.querySelector('form');
form.addEventListener('click', handleSubmitForm);

const title = document.querySelector('h1');
title.addEventListener('mouseenter', changeTitleColor);
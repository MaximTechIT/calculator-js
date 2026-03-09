let firstNumber = ''

let operator = ''

let secondNumber = ''

let result = 0



const buttons = document.querySelector('.buttons')


buttons.addEventListener('click' , function(e) {

    const display = document.querySelector('#display')


    if (e.target.classList.contains('digit')) {

        const number = e.target.dataset.value

        if (display.textContent === '0') {
            display.textContent = ''
        }

        display.textContent += number

        if (operator === '') {

            firstNumber = display.textContent

        } else {

            secondNumber = display.textContent
    }

    }

    if (e.target.classList.contains('operator') && e.target.dataset.value !== '=' && e.target.dataset.value !== '%' && e.target.dataset.value !== '.') {

        operator = e.target.dataset.value

        display.textContent = '0'

    }

    if (e.target.dataset.value === '=' )  {

        switch(operator) {

            case '+':
                result = parseFloat(firstNumber) + parseFloat(secondNumber)
            break

            case '-':
                result = parseFloat(firstNumber) - parseFloat(secondNumber)
            break

            case '*':
                result = parseFloat(firstNumber) * parseFloat(secondNumber)
            break

            case '/':
                result = parseFloat(firstNumber) / parseFloat(secondNumber)
            break

        }

        
        display.textContent = result

        firstNumber = result

        secondNumber = ''

        operator = ''

    }


    if (e.target.classList.contains('clear')) {

        display.textContent = '0'

        firstNumber = ''

        secondNumber = ''

        operator = ''

    }

    if (e.target.classList.contains('backspace')) {
        
        display.textContent = display.textContent.slice(0 , -1)

    }


    if (e.target.dataset.value === '%') {

        display.textContent = parseFloat(display.textContent) / 100

    }

    if (e.target.dataset.value === '.') {
    if (!display.textContent.includes('.')) {
        display.textContent += '.'
    }
}



})
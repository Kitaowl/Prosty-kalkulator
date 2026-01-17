        let a = ''
        let b = ''
        let action = null

        const actionButtons = document.querySelectorAll('.action')
        const equalsButton = document.querySelector('.equalsButton')
        const resultElement = document.querySelector('#wynik')
        const resetBtn = document.getElementById('reset')
        resetBtn.onclick = resetBtnHandler

        equalsButton.onclick = function() {
            if (a && b && action) {
                switch (action) {
                    case "+": {
                        resultElement.innerText = parseInt(a) + parseInt(b)
                        break;
                    }
                    case "-": {
                        resultElement.innerText = parseInt(a) - parseInt(b)
                        break;
                    }
                    case "/": {
                        resultElement.innerText = parseInt(a) / parseInt(b)
                        break;
                    }
                    case "*": {
                        resultElement.innerText = parseInt(a) * parseInt(b)
                        break;
                    }
                }
            } else {
                console.log('nie podano wszystkich rzeczy')
            }
        }

        function onActionClicked(event) {
            const targetAction = event.target.innerText
            
            if (a !== null) {
                action = targetAction
            }
        }

        actionButtons.forEach((element) => {
            element.onclick = onActionClicked
        })

        function onButtonClicked(number) {
            if (action === null) {
                a = a + String(number)
            } else {
                b = b + String(number)
            }
            console.log(number)
        }

        function resetBtnHandler() {
            a = ''
            b = ''
            action = null
            resultElement.innerText = ''
        }

        for (let i = 0; i <= 9; i++) {
            const btn = document.createElement('button')

            btn.onclick = () => onButtonClicked(i)
            
            btn.innerText = String(i)

            document.body.append(btn)
        }
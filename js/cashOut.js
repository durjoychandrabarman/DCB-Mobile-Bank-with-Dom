document.getElementById('cashout-btn').addEventListener('click', function (event) {
    event.preventDefault();
    const amount = getElementById("amount-withdraw")
    const pin = getElementById("cashout-pin-number")

    const mainBalance = getInnerTextById("main-balance")

    const agentNumber = document.getElementById("agent-number").value;

    if (agentNumber.length === 11) {
        if (amount) {
            if (pin === 1234) {
                if (amount <= mainBalance) {
                    const cashOut = mainBalance - amount;
                    setInnerText("main-balance", cashOut)

                    const clearAmountInput = document.getElementById('amount-withdraw').value = '';


                    alert('Cash Out succesfull')
                    console.log(cashOut)


                    const transactionContainer = document.getElementById('transaction-container');
                    const createElement = document.createElement('p');
                    createElement.innerText = `
                        added ${amount} form ${agentNumber} cashOut successfull
                    
                    `
                    transactionContainer.appendChild(createElement);

                }
                else {
                    alert('Insufficient balance');
                    return;
                }


            }
            else {
                alert('Need valid pin Number')
            }
        }
        else {
            alert('Added your amount')
        }
    }
    else {
        alert('Added your Agent number')
    }
})
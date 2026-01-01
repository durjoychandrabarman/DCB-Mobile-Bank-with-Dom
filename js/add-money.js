document.getElementById('btn-add-money').addEventListener('click', function (event) {
    event.preventDefault();
    const amount = getElementById("amount-input");
    const pin = getElementById("pin");
    const mainBalance = getInnerTextById("main-balance")

    const bankAccountNumber = document.getElementById('Bank-account-number').value;

    if (bankAccountNumber.length === 11) {
        if (amount) {
            if (pin === 1234) {
                const sum = mainBalance + amount;
                // const addedMainBalance = document.getElementById('main-balance');
                // addedMainBalance.innerText = sum;
                setInnerText("main-balance", sum)

                const clearAmountInput = document.getElementById('amount-input').value = '';

                alert('Add Money successfull')

                const transactionContainer = document.getElementById('transaction-container');
                const createElement = document.createElement('p');
                createElement.innerText = `
                        added ${amount} form ${bankAccountNumber}
                    
                    `
                transactionContainer.appendChild(createElement);
            }
            else {
                alert('Please Type your current PIN')
            }
        }
        else {
            alert('Please added amount ')
        }
    }
    else {
        alert('Please Need valid BankNumber')
    }
    // console.log(pinConverted)

})

document.getElementById('Cashout-section').style.display = 'none'
document.getElementById('transaction-section').style.display = 'none'

document.getElementById('add-money-card').addEventListener('click',function(){
    handleToggle ('add-money-section', 'block')
    handleToggle ('Cashout-section', 'none')
    handleToggle ('transaction-section', 'none')
})

document.getElementById('cashout-card').addEventListener('click',function(){
    handleToggle ('Cashout-section', 'block')
    handleToggle ('add-money-section', 'none')
    handleToggle ('transaction-section', 'none')
})

document.getElementById('transaction-card').addEventListener('click',function(){
    handleToggle ('transaction-section', 'block')
    handleToggle ('Cashout-section', 'none')
    handleToggle ('add-money-section', 'none')
})


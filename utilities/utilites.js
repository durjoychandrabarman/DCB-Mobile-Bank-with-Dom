// alert()
function getElementById (id){
    const allValues =document.getElementById(id).value;
    const convertedAllValues = parseFloat(allValues)
    return convertedAllValues ;
}

function getInnerTextById(id){
    const allinnerText = document.getElementById(id).innerText;
    const convertedAllinnerText = parseFloat(allinnerText)
    return allinnerText ;
}

function setInnerText (id , value){
    document.getElementById(id).innerText = value;
}


function handleToggle (id ,status) {
    document.getElementById(id).style.display = status;
}

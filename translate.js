let inputText = document.querySelector('#input-text');
let outputText = document.querySelector('#output-text');
let buttonTranslate = document.querySelector('#btn-translate');
let apiUrl = "https://api.funtranslations.com/translate/dothraki.json";

function errorHandle(error){
    alert('Error occurred');
    console.log('error occurred', error);
}

function clickHandler(){
    let text = inputText.value;
    let updateUrl = apiUrl + "?text=" + text;
    fetch(updateUrl).then(response => 
        response.json()).then(json => 
            outputText.innerHTML =
            (json.contents.translated)).catch(errorHandle);
}

buttonTranslate.addEventListener("click", clickHandler);
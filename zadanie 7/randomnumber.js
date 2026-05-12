RandomNum = Math.floor(Math.random()*6);
console.log(RandomNum);

let question = prompt("Zadaj mi pytanie: ");
let answer = "nie wiem";
if ( question == "Zdam?"){
    answer = "jak będziesz mieć farta";
}
else if (question == "Czy będę bogaty?" ){
    answer = "Zawsze jest szansa";
}
else if (question == "Kiedy kupie dom?"){
    answer = "Nigdy nie wiadomo";
}

document.write(`Zadano mi pytanie: ${question}`);
document.write(`<br>Moja odpowiedź brzmi: ${answer}`);

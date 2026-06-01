function addCard(){
let q = document.getElementById("newQuestion").value;
let a = document.getElementById("newAnswer").value;

if(q && a){
flashcards.push({
question:q,
answer:a
});

document.getElementById("newQuestion").value="";
document.getElementById("newAnswer").value="";

alert("Flashcard Added!");
}
}

function deleteCard(){

if(flashcards.length > 1){

flashcards.splice(current,1);

current = 0;

loadCard();

alert("Flashcard Deleted!");
}
else{
alert("At least one flashcard must remain.");
}
}
const flashcards = [
{
question:"What is HTML?",
answer:"HyperText Markup Language"
},
{
question:"What is CSS?",
answer:"Cascading Style Sheets"
},
{
question:"What is JavaScript?",
answer:"Programming language for web development"
}
];

let current = 0;

function loadCard(){
document.getElementById("question").innerText =
flashcards[current].question;

document.getElementById("answer").innerText = "";
}

function showAnswer(){
document.getElementById("answer").innerText =
flashcards[current].answer;
}

function nextCard(){
current = (current + 1) % flashcards.length;
loadCard();
}

function prevCard(){
current = (current - 1 + flashcards.length) %
flashcards.length;
loadCard();
}

loadCard();
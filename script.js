const textTyping = [
    "Кошка спит на окне. ", 
    "Солнце светит ярко. ", 
    "Мой кот любит рыбу. ",
    "Утро. Кофе. Тишина. ",
    "Идёт дождь за окном. ",
    "Ветер шумит в листве. ",
    "На столе лежит книга. ",
    "Пора начинать работу. ",
    "Вечер. Город. Огни. ",
    "Мама мыла раму.",
];

const typing = document.querySelector(".typing");
const textDisplay = document.querySelector("#text-display");
let indexChar = 0;

textTyping.forEach(text => {
    const char = text.split("").map(char => {
        const span = document.createElement("span");
        span.classList.add("char");
        span.textContent = char;
        return span;
        }      
    );
    textDisplay.append(...char);
});
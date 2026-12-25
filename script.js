const textTyping = [
    "Сегодня хорошая погода для прогулки в парке.", 
    "Утром я пью кофе и читаю новости.", 
    "В лесу растут высокие сосны и пушистые ели.",
    "Программирование — это интересно и полезно.",
    "Мой брат любит играть в футбол по выходным.",
    "За окном идёт снег, и всё вокруг белое.",
    "В магазине на углу продают свежий хлеб.",
    "Учиться новому всегда полезно и важно.",
    "Летом мы ездили на море и много купались.",
    "Каждое утро я делаю зарядку и бегаю в парке.",
];

const textDisplay = document.querySelector("#text-display");
const time = document.querySelector("#time");
const wpm = document.querySelector("#wpm");
const accuracy = document.querySelector("#accuracy");

const random = Math.floor(Math.random() * textTyping.length);
const randomText = textTyping[random];

const spans = randomText.split("").map(char => {
    const span = document.createElement("span");
    span.classList.add("char");
    span.textContent = char;
    return span;
});

textDisplay.append(...spans);
textDisplay.querySelector(".char").classList.add("char--current");

let currentIndex = 0;
let second = 0;

let isReading = false;
let taimerId = null;

let correctChars = 0;
let incorrectChars = 0

document.addEventListener("keydown", (e) => {
    if(e.key === " ") e.preventDefault();

    const spans = document.querySelectorAll(".char");

    if(e.key === "Backspace") {
        if(currentIndex === 0) return;

        if(spans[currentIndex]) {
            spans[currentIndex].classList.remove("char--current");
        }

        currentIndex--;
        spans[currentIndex].classList.remove("char--correct", "char--incorrect");
        spans[currentIndex].classList.add("char--current");
        return;
    }

    if(e.key.length !== 1) return;

    if(!isReading) {
        isReading = true;

        taimerId = setInterval(() => {
            second++;
            time.textContent = `${second}с`;

            wpm.textContent = Math.round((correctChars / 5) / (second / 60));

            const totalTyped = correctChars + incorrectChars;
            accuracy.textContent = `${Math.round((correctChars / totalTyped) * 100)}%`;
        }, 1000);
    }

    const currentSpan = spans[currentIndex];
    if(!currentSpan) return;

    if(e.key === currentSpan.textContent) {
        currentSpan.classList.add("char--correct");
        correctChars++;
    }else {
        currentSpan.classList.add("char--incorrect");
        incorrectChars++;
    }

    currentSpan.classList.remove("char--current");
    currentIndex++;

    if (currentIndex === spans.length) {
    clearInterval(taimerId);

    const finalSeconds = second || 1;
    wpm.textContent = Math.round((correctChars / 5) / (finalSeconds / 60));

    const totalTyped = correctChars + incorrectChars;
    accuracy.textContent = `${Math.round((correctChars / totalTyped) * 100)}%`;
}

    if(spans[currentIndex]) {
            spans[currentIndex].classList.add("char--current");
    }
});
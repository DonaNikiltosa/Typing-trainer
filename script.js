const textTyping = [
    "Ранним утром, когда солнце только начинает подниматься над горизонтом, воздух становится особенно свежим и чистым.", 
    "В небольшом кафе на углу улицы всегда пахнет свежим хлебом, и туда приходят люди за чашкой горячего кофе.", 
    "Мой сосед по лестничной площадке держит большого рыжего кота, который любит сидеть на подоконнике и смотреть на голубей.",
    "Если внимательно слушать, можно услышать, как за окном шумит ветер, шелестят листья и где-то далеко лает собака.",
    "В выходные мы обычно выбираемся за город, гуляем по лесу, собираем грибы и возвращаемся домой уставшими, но довольными.",
    "Программирование учит не только писать код, но и разбивать большую задачу на маленькие шаги и терпеливо их решать.",
    "В детстве я любил проводить летние каникулы у бабушки в деревне, где было много свободного времени и совсем не было интернета.",
    "Когда наступает вечер, город зажигает огни, и улицы наполняются людьми, которые спешат домой после долгого рабочего дня.",
];

const textDisplay = document.querySelector("#text-display");
const time = document.querySelector("#time");
const wpm = document.querySelector("#wpm");
const accuracy = document.querySelector("#accuracy");
const result = document.querySelector("#result");
const resultWpm = document.querySelector("#result-wpm");
const resultAccuracy = document.querySelector("#result-accuracy");
const resultTime = document.querySelector("#result-time");
const restartBtn = document.querySelector("#restart-btn");

let currentIndex = 0;
let seconds = 0;

let isTaimerReading = false;
let taimerId = null;

let correctChar = 0;
let incorrectChar = 0;

function initGame() {
    clearInterval(taimerId);

    currentIndex = 0;
    seconds = 0;

    isTaimerReading = false;
    taimerId = null;

    correctChar = 0;
    incorrectChar = 0;

    textDisplay.innerHTML = "";

    wpm.textContent = "0";
    accuracy.textContent = "100%";
    time.textContent = "0.0с";
    result.hidden = true;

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
}

document.addEventListener("keydown", (e) => {
    if (!result.hidden) return;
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

    if(e.key.length !==1) return;

    if(!isTaimerReading) {
        isTaimerReading = true;

        taimerId = setInterval(() => {
            seconds++;
            time.textContent = `${seconds}с`;

            const allChar = correctChar + incorrectChar;

            wpm.textContent = Math.round((correctChar / 5) / (seconds / 60));
            accuracy.textContent = `${Math.round((correctChar / allChar) * 100)}%`;
        }, 1000);
    }

    const currentSpan = spans[currentIndex];
    if(!currentSpan) return;

    if(e.key === currentSpan.textContent) {
        currentSpan.classList.add("char--correct");
        correctChar++;
    }else {
        currentSpan.classList.add("char--incorrect");
        incorrectChar++;
    }

    currentSpan.classList.remove("char--current");
    currentIndex++;

    if(currentIndex === spans.length) {
        clearInterval(taimerId);
        
        const allChar = correctChar + incorrectChar;
        let allSeconds = seconds || 1;

        wpm.textContent = Math.round((correctChar / 5) / (allSeconds / 60));
        accuracy.textContent = `${Math.round((correctChar / allChar) * 100)}%`;

        resultWpm.textContent = wpm.textContent;
        resultAccuracy.textContent = accuracy.textContent;
        resultTime.textContent = `${allSeconds}с`;
        result.hidden = false;
    };

    if(spans[currentIndex]) {
        spans[currentIndex].classList.add("char--current");
    }
});

restartBtn.addEventListener("click", () => {
    initGame();
    restartBtn.blur();
});

initGame();
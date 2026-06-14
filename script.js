const paragraphs = [
    "The future belongs to those who continuously learn and adapt to changing technology.",
    "Programming is the art of telling another human what one wants the computer to do.",
    "Practice makes progress and consistency beats intensity every single time.",
    "JavaScript is one of the most powerful languages used in modern web development.",
    "Great software is built by passionate developers solving meaningful problems.",
    "Success is the result of small efforts repeated day after day without giving up.",
    "Every expert was once a beginner who decided not to quit learning.",
    "Technology is best when it brings people together and solves real world problems.",
    "Web development combines creativity and logic to build amazing digital experiences.",
    "The best way to predict the future is to create it through innovation and hard work.",
    "Coding teaches problem solving skills that can be applied in every area of life.",
    "Learning never exhausts the mind but instead opens new opportunities and perspectives.",
    "A good programmer looks both ways before crossing a one way street.",
    "Discipline is choosing between what you want now and what you want most.",
    "Small daily improvements eventually lead to remarkable long term results.",
    "The internet has transformed the way people communicate learn and work together.",
    "Consistency beats motivation because habits remain even when motivation disappears.",
    "Clean code is not written by following rules but by understanding principles.",
    "The beautiful thing about learning is that nobody can take it away from you.",
    "Programming is the closest thing we have to a superpower in the digital age.",
    "Every bug you fix makes you a better developer than yesterday.",
    "Your keyboard is the brush and code is the paint of a programmer.",
    "Focus on progress not perfection when learning a new skill.",
    "The journey of a thousand miles begins with a single step.",
    "Knowledge grows when it is shared with others and applied consistently."
];

const paragraph = document.getElementById("paragraph");
const input = document.getElementById("input");

const timer = document.getElementById("timer");
const wpmEl = document.getElementById("wpm");
const accEl = document.getElementById("accuracy");
const cpmEl = document.getElementById("cpm");

const progress = document.getElementById("progress");

const restart = document.getElementById("restart");
const timeSelect = document.getElementById("timeSelect");

let time = parseInt(timeSelect.value);
let maxTime = parseInt(timeSelect.value);

let started = false;
let interval = null;

let mistakes = 0;
let typedChars = 0;

function loadParagraph() {
    const random =
        paragraphs[Math.floor(Math.random() * paragraphs.length)];

    paragraph.innerHTML = random
        .split("")
        .map(char => `<span>${char}</span>`)
        .join("");
}

loadParagraph();

function startTimer() {
    interval = setInterval(() => {
        time--;

        timer.textContent = time;

        progress.style.width =
            ((maxTime - time) / maxTime) * 100 + "%";

        if (time <= 0) {
            clearInterval(interval);
            input.disabled = true;

            saveHistory();
            showResults();
        }
    }, 1000);
}

input.addEventListener("input", () => {

    if (!started) {
        started = true;
        startTimer();
    }

    const chars = paragraph.querySelectorAll("span");
    const typed = input.value.split("");

    mistakes = 0;

    chars.forEach((char, index) => {

        const typedChar = typed[index];

        if (typedChar == null) {

            char.classList.remove("correct", "wrong");

        } else if (typedChar === char.innerText) {

            char.classList.add("correct");
            char.classList.remove("wrong");

        } else {

            char.classList.add("wrong");
            char.classList.remove("correct");

            mistakes++;
        }
    });

    typedChars = typed.length;

    const correct = typedChars - mistakes;

    const accuracy =
        typedChars === 0
            ? 100
            : Math.round((correct / typedChars) * 100);

    const elapsedTime =
        (maxTime - time) > 0
            ? (maxTime - time)
            : 1;

    const wpm = Math.round(
        ((correct / 5) / elapsedTime) * 60
    );

    const cpm = correct;

    wpmEl.textContent = wpm;
    accEl.textContent = accuracy + "%";
    cpmEl.textContent = cpm;

    const originalText = paragraph.textContent;

    if (
        input.value.length === originalText.length &&
        mistakes === 0
    ) {

        clearInterval(interval);

        input.disabled = true;

        saveHistory();

        showResults();
    }
});

restart.addEventListener("click", () => {

    clearInterval(interval);

    started = false;

    time = parseInt(timeSelect.value);
    maxTime = parseInt(timeSelect.value);

    timer.textContent = time;

    input.value = "";
    input.disabled = false;

    mistakes = 0;
    typedChars = 0;

    progress.style.width = "0%";

    wpmEl.textContent = "0";
    accEl.textContent = "100%";
    cpmEl.textContent = "0";

    const resultBox =
        document.getElementById("resultBox");

    if (resultBox) {
        resultBox.style.display = "none";
    }

    loadParagraph();
});

timeSelect.addEventListener("change", () => {

    time = parseInt(timeSelect.value);
    maxTime = parseInt(timeSelect.value);

    timer.textContent = time;
});

function saveHistory() {

    const result = {
        wpm: wpmEl.textContent,
        accuracy: accEl.textContent,
        date: new Date().toLocaleString()
    };

    let history =
        JSON.parse(
            localStorage.getItem("typingHistory")
        ) || [];

    history.push(result);

    localStorage.setItem(
        "typingHistory",
        JSON.stringify(history)
    );

    renderHistory();
}

function renderHistory() {

    const history =
        JSON.parse(
            localStorage.getItem("typingHistory")
        ) || [];

    const list =
        document.getElementById("historyList");

    if (!list) return;

    list.innerHTML = "";

    [...history].reverse().forEach(item => {

        list.innerHTML += `
            <li>
                WPM: ${item.wpm}
                |
                Accuracy: ${item.accuracy}
                |
                ${item.date}
            </li>
        `;
    });
}

renderHistory();

document
    .getElementById("themeBtn")
    .addEventListener("click", () => {

        document.body.classList.toggle("light");
    });

function showResults() {

    const resultBox =
        document.getElementById("resultBox");

    if (!resultBox) return;

    document.getElementById("finalWpm").textContent =
        wpmEl.textContent;

    document.getElementById("finalAcc").textContent =
        accEl.textContent;

    document.getElementById("finalCpm").textContent =
        cpmEl.textContent;

    resultBox.style.display = "block";
}

function closeResult() {

    const resultBox =
        document.getElementById("resultBox");

    if (resultBox) {
        resultBox.style.display = "none";
    }
}

const messages = [
  "Are you sure Aaloo? 😳💗",
  "Really sure?? 😭👉👈",
  "Are you positive?? 😵‍💘",
  "Aaloo please na… 🥺✨",
  "Just think about it! 🤔💞",
  "If you say no, Ghar ke samne kalesh karunga… 😔💔",
  "I’ll be very sad… 😢💘",
  "I’ll be very very very sad… 😭😭😭💞",
  "Okay fine… I’ll stop asking… 😤😔",
  "Just kidding 😆— say yes please!! ❤️🌹💖"
];


let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}

const texts = [
    "Yea Tybert saye ye me trouthe / loue ye wel myes? / Yf I loue hem wel? said the catte / I loue myes better than ony thyng that men gyue me", //The History of Reynard the Fox
    "Fundamentally I am a light-hearted person. That is, I enjoy all the things that light-hearted people enjoy.", //Two Serious Ladies
    "Cry as you / will, take what you / need, the night is young / and limitless our greed"
];

const randomIndex = Math.floor(Math.random() * texts.length);
document.getElementById('randomText').innerText = texts[randomIndex];
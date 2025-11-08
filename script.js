let noCount = 0;
const sadTexts = [
    "parat vichaar kar ha! 😢",
    "tu kharach asa karnaar? 💔",
    "ayee bayko! 🥺",
    "kasa hoycha majha! 😭",
    "Ekda haatat hath deun baghshil? 🙏",
    "Tu majha sarvasva aahes! 💖",
    "Majha tujhyavr khup khuuup khuuuuup jast prem aahe! 😘",
    "I khup khuup khuuuuup jast love you! 🥰"
];

document.getElementById('yes-btn').addEventListener('click', function() {
    document.getElementById('question').style.display = 'none';
    document.getElementById('buttons').style.display = 'none';
    document.getElementById('sad-texts').style.display = 'none';
    const message = document.getElementById('message');
    message.innerHTML = 'CHALA CHALA LAGNACHI TAARIKH KAADUYA 💍🎉❤️';
    message.style.display = 'block';
});

document.getElementById('no-btn').addEventListener('click', function() {
    noCount++;
    const noBtn = document.getElementById('no-btn');
    
    // Move the no button to a random position
    const container = document.getElementById('container');
    const containerRect = container.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    
    const maxX = containerRect.width - btnRect.width;
    const maxY = containerRect.height - btnRect.height;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    noBtn.style.position = 'absolute';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    
    // Add sad text
    const sadTextsDiv = document.getElementById('sad-texts');
    if (noCount <= sadTexts.length) {
        const newSadText = document.createElement('div');
        newSadText.className = 'sad-text';
        newSadText.innerHTML = sadTexts[noCount - 1];
        sadTextsDiv.appendChild(newSadText);
    } else {
        // After all texts, add a pleading one
        const newSadText = document.createElement('div');
        newSadText.className = 'sad-text';
        newSadText.innerHTML = "Bass na ata ho bolllll! 😭💔";
        sadTextsDiv.appendChild(newSadText);
    }
});

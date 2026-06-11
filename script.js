let count = 0;
let btn = document.getElementById('btn');
let countDisplay = document.getElementById('count');

btn.addEventListener('click' , function() {
    count = count + 1;
    countDisplay.textContent = count;
})


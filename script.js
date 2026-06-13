let count = 0;
let btn = document.getElementById('btn');
let countDisplay = document.getElementById('count');
let reset = document.getElementById('reset');

btn.addEventListener('click' , function() {
    count = count + 1;
    countDisplay.textContent = count;
    if (count % 100 === 0) {
        countDisplay.style.color = 'blue'
    }
    else if(count % 75 === 0) {
        countDisplay.style.color = 'green'
    }
    else if(count % 50 === 0) {
        countDisplay.style.color = 'orange'
    }
    else if(count % 25 === 0) {
        countDisplay.style.color = 'red'
    }
})

reset.addEventListener('click' , function(){
    count = 0;
    countDisplay.textContent = count
})


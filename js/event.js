// option 02 event handler
function makeGreen() {
    document.body.style.backgroundColor = "lightGreen"
} 

function makeCoral() {
    document.body.style.backgroundColor = "coral"
}

// option 03 event handler
const btnMakeRed = document.getElementById('btn-make-red');

btnMakeRed.onclick = function makeRed() {
    document.body.style.backgroundColor = 'red'
}

const makeYellow = document.getElementById('make-yellow');

makeYellow.onclick = function makeYellow() {
    document.body.style.backgroundColor = 'yellow'
}

// option 03 different version
const makeBrownBtn = document.getElementById('make-brown');
makeBrownBtn.onclick = makeBrown;

function makeBrown() {
    document.body.style.backgroundColor = 'brown'
}


// option 04
// addEventListener
// document.getElementById().addEventListener('event', handel);
document.getElementById('btn-make-gold').addEventListener('click', function makeGold() {
    document.body.style.backgroundColor = "gold";
})

document.getElementById('btn-make-orange').addEventListener('click', function () {
    document.body.style.backgroundColor = 'orange';
})

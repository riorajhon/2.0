var modal = document.getElementById("myModal")
var modal1 = document.getElementById("myModal1")
var span = document.getElementsByClassName("close")[0]
var span1 = document.getElementsByClassName("close")[1]

class Sequence {
    constructor() {
        this.initial = [];
        this.step = -1;
    }

    start() {
        this.initial = []
        this.step = -1
        this.initialValue()
    }

    initialValue() {
        let temp = [0, 1, 2, 3, 4, 5, 6, 7, 8]
        let i
        let k = 9;
        while (k > 0) {
            let rand = Math.floor(Math.random() * k)
            this.initial.push(temp[rand]);
            temp = temp.filter((value, index) => index != rand);
            k--;
        }
        this.display();
    }
    check() {
        let flag = true;
        for (let i = 0; i < 8; i++)
            if (this.initial[i] != i + 1) flag = false
        if (flag) {
            modal1.style.display = "block";
        }
    }
    display() {
        document.getElementById("game").innerHTML = `
                    <div class="d-flex">
                        <button class="btn mbtn" id=i${this.initial[0]} >${this.initial[0]}</button>
                        <button class="btn mbtn" id=i${this.initial[1]} >${this.initial[1]}</button>
                        <button class="btn mbtn" id=i${this.initial[2]} >${this.initial[2]}</button>
                    </div>
                    <div class="d-flex">
                        <button class="btn mbtn" id=i${this.initial[3]} >${this.initial[3]}</button>
                        <button class="btn mbtn" id=i${this.initial[4]} >${this.initial[4]}</button>
                        <button class="btn mbtn" id=i${this.initial[5]} >${this.initial[5]}</button>
                    </div>
                    <div class="d-flex">
                        <button class="btn mbtn" id=i${this.initial[6]} >${this.initial[6]}</button>
                        <button class="btn mbtn" id=i${this.initial[7]} >${this.initial[7]}</button>
                        <button class="btn mbtn" id=i${this.initial[8]} >${this.initial[8]}</button>
                    </div>
        `
        this.step++
        if (this.step > 100) {
            modal.style.display = "block";
        }
        else document.getElementById("step").innerHTML = `${this.step} steps`
        this.check()
    }

    mSwape(a, b) {
        if (a >= 0 && a < 9) {
            let temp = this.initial[a]
            this.initial[a] = this.initial[b]
            this.initial[b] = temp
            this.display()
        }
    }
}

var mySequence = new Sequence()
mySequence.start()

function action(event) {
    let index = mySequence.initial.findIndex(v => v === 0)
    let mod = index % 3
    switch (event.key) {
        case "ArrowDown": mySequence.mSwape(index + 3, index); break;
        case "ArrowUp": mySequence.mSwape(index - 3, index); break;
        case "ArrowLeft":
            if (mod != 0) mySequence.mSwape(index - 1, index);
            break;
        case "ArrowRight":
            if (mod != 2) mySequence.mSwape(index + 1, index);
            break;
        default: break;
    }
}



span.onclick = function () {
    modal.style.display = "none";
    mySequence.start()
}
span1.onclick = function () {
    modal1.style.display = "none";
    mySequence.start()
}
window.onclick = function (event) {
    if (event.target == modal) {
        modal.style.display = "none";
        modal1.style.display = "none";
    }
}